import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import {
  deleteStreamingPlatform,
  updateStreamingPlatform,
} from '@/lib/database';
import { parsePlatformInput } from '@/lib/streaming-platforms';
import { revalidateStreamingPlatforms } from '@/lib/revalidate-platforms';
import { platformWriteError } from '../platform-errors';

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function platformId(params: RouteParams['params']) {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const authResult = await requireRole(['ADMIN']);
  if (!authResult.authorized) return authResult.response;
  const id = await platformId(params);
  if (!id) return NextResponse.json({ error: 'notFound' }, { status: 404 });
  const parsed = parsePlatformInput(await request.json().catch(() => null));
  if (!parsed.ok)
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const platform = await updateStreamingPlatform(id, parsed.data);
    revalidateStreamingPlatforms();
    return NextResponse.json(platform);
  } catch (error) {
    return platformWriteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const authResult = await requireRole(['ADMIN']);
  if (!authResult.authorized) return authResult.response;
  const id = await platformId(params);
  if (!id) return NextResponse.json({ error: 'notFound' }, { status: 404 });
  try {
    await deleteStreamingPlatform(id);
    revalidateStreamingPlatforms();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return platformWriteError(error);
  }
}
