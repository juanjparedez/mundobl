import { NextRequest, NextResponse, after } from 'next/server';
import { prisma } from '@/lib/database';
import { requireAuth } from '@/lib/auth-helpers';
import { notifyUser } from '@/lib/notifications';
import { PUBLIC_TASK_TYPES } from '@/lib/team-tasks/stages';

const VOTE_MILESTONES = [1, 5, 10, 25, 50, 100];

// POST /api/feature-requests/[id]/vote — autenticado, toggle voto
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = await requireAuth();
    if (!authResult.authorized) return authResult.response;

    const { id } = await params;
    const featureRequestId = parseInt(id);
    if (isNaN(featureRequestId)) {
      return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
    }

    const existing = await prisma.featureVote.findUnique({
      where: {
        userId_featureRequestId: {
          userId: authResult.userId,
          featureRequestId,
        },
      },
    });

    if (existing) {
      await prisma.featureVote.delete({
        where: { id: existing.id },
      });
      return NextResponse.json({ voted: false });
    }

    // Las tareas internas del equipo (task/decision) no se votan.
    const votable = await prisma.featureRequest.findFirst({
      where: { id: featureRequestId, type: { in: [...PUBLIC_TASK_TYPES] } },
      select: { id: true },
    });
    if (!votable) {
      return NextResponse.json(
        { error: 'Solicitud no encontrada' },
        { status: 404 }
      );
    }

    await prisma.featureVote.create({
      data: {
        userId: authResult.userId,
        featureRequestId,
      },
    });

    // Notificar al autor solo cuando los votos cruzan un hito y no
    // cuando es el mismo autor el que vota.
    const [voteCount, fr] = await Promise.all([
      prisma.featureVote.count({ where: { featureRequestId } }),
      prisma.featureRequest.findUnique({
        where: { id: featureRequestId },
        select: { userId: true, title: true },
      }),
    ]);

    if (
      fr?.userId &&
      fr.userId !== authResult.userId &&
      VOTE_MILESTONES.includes(voteCount)
    ) {
      const ownerId = fr.userId;
      const requestTitle = fr.title;
      after(() =>
        notifyUser({
          userId: ownerId,
          type: 'feature_votes_milestone',
          title: `Tu solicitud "${requestTitle}" alcanzó ${voteCount} ${voteCount === 1 ? 'voto' : 'votos'}`,
          linkPath: '/feedback',
          refType: 'feature_votes_milestone',
          refId: `${featureRequestId}:${voteCount}`,
        }).catch(() => {})
      );
    }

    return NextResponse.json({ voted: true });
  } catch (error) {
    console.error('Error toggling vote:', error);
    return NextResponse.json({ error: 'Error al votar' }, { status: 500 });
  }
}
