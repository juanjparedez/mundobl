import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import {
  createStreamingPlatform,
  getStreamingPlatformsForAdmin,
} from '@/lib/database';
import { parsePlatformInput } from '@/lib/streaming-platforms';
import { revalidateStreamingPlatforms } from '@/lib/revalidate-platforms';
import { platformWriteError } from './platform-errors';

export async function GET() {
  const authResult = await requireRole(['ADMIN']);
  if (!authResult.authorized) return authResult.response;
  return NextResponse.json(await getStreamingPlatformsForAdmin());
}

export async function POST(request: NextRequest) {
  const authResult = await requireRole(['ADMIN']);
  if (!authResult.authorized) return authResult.response;
  const parsed = parsePlatformInput(await request.json().catch(() => null));
  if (!parsed.ok)
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const platform = await createStreamingPlatform(parsed.data);
    revalidateStreamingPlatforms();
    return NextResponse.json(platform, { status: 201 });
  } catch (error) {
    return platformWriteError(error);
  }
}
