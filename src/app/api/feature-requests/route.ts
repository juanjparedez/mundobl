import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';
import { requireAuth } from '@/lib/auth-helpers';
import { auth } from '@/lib/auth';
import { checkFeatureRequestRateLimit } from '@/lib/rate-limit';
import {
  parseFeatureRequestImages,
  parseFeatureRequestInput,
} from '@/lib/feature-request-input';
import { logCriticalAction } from '@/lib/access-log';
import { PUBLIC_TASK_TYPES, TEAM_ONLY_FIELDS } from '@/lib/team-tasks/stages';

/** Lo publico de una solicitud: sin notas ni campos internos del equipo. */
const PUBLIC_COUNT = {
  _count: {
    select: { votes: true, comments: { where: { internal: false } } },
  },
} as const;

export async function GET() {
  try {
    // Sesion opcional: el board es publico. Si hay user logueado calculamos
    // `hasVoted` para el; NO exponemos la lista de quien voto (privacidad).
    const session = await auth();
    const currentUserId = session?.user?.id;

    const requests = await prisma.featureRequest.findMany({
      where: {
        type: { in: [...PUBLIC_TASK_TYPES] },
      },
      omit: TEAM_ONLY_FIELDS,
      include: {
        user: { select: { id: true, name: true, nickname: true, image: true } },
        ...PUBLIC_COUNT,
        ...(currentUserId && {
          votes: { where: { userId: currentUserId }, select: { id: true } },
        }),
        images: { select: { id: true, url: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    type FRWithVotes = (typeof requests)[number] & {
      votes?: { id: number }[];
    };
    const enriched = (requests as FRWithVotes[]).map((r) => {
      const { votes, ...rest } = r;
      return { ...rest, hasVoted: !!votes && votes.length > 0 };
    });

    return NextResponse.json(enriched);
  } catch (error) {
    console.error('Error fetching feature requests:', error);
    return NextResponse.json(
      { error: 'Error al obtener las solicitudes' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let requesterUserId: string | null = null;
  try {
    const authResult = await requireAuth();
    if (!authResult.authorized) return authResult.response;
    requesterUserId = authResult.userId;

    const rl = await checkFeatureRequestRateLimit(authResult.userId);
    if (!rl.ok) {
      return NextResponse.json(
        { error: rl.reason },
        {
          status: 429,
          headers: { 'Retry-After': String(rl.retryAfterSeconds) },
        }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Título y tipo son requeridos' },
        { status: 400 }
      );
    }
    const fields = body as Record<string, unknown>;
    const input = parseFeatureRequestInput(fields);
    if (!input) {
      return NextResponse.json(
        { error: 'Título, descripción o tipo no válidos' },
        { status: 400 }
      );
    }
    const imageUrls = parseFeatureRequestImages(
      fields.imageUrls,
      authResult.userId
    );
    if (!imageUrls) {
      return NextResponse.json(
        { error: 'Imágenes no válidas' },
        { status: 400 }
      );
    }

    const featureRequest = await prisma.featureRequest.create({
      data: {
        ...input,
        userId: authResult.userId,
        images:
          imageUrls.length > 0
            ? { create: imageUrls.map((url) => ({ url })) }
            : undefined,
      },
      omit: TEAM_ONLY_FIELDS,
      include: {
        user: { select: { id: true, name: true, nickname: true, image: true } },
        ...PUBLIC_COUNT,
        images: { select: { id: true, url: true } },
      },
    });

    // Recien creada: el autor todavia no la voto.
    return NextResponse.json(
      { ...featureRequest, hasVoted: false },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating feature request:', error);
    const message = error instanceof Error ? error.message : String(error);
    logCriticalAction(
      'ERROR_FEATURE_REQUEST_CREATE',
      '/api/feature-requests',
      'POST',
      requesterUserId,
      message.slice(0, 500)
    );
    return NextResponse.json(
      { error: 'Error al crear la solicitud' },
      { status: 500 }
    );
  }
}
