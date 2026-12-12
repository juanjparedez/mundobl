import { NextResponse } from 'next/server';
import {
  prisma,
  getWatchingPreferences,
  getCommunityAccountExport,
} from '@/lib/database';
import { TEAM_ONLY_FIELDS } from '@/lib/team-tasks/stages';
import { requireAuth } from '@/lib/auth-helpers';

/**
 * GET /api/user/account/export
 *
 * Devuelve un JSON descargable con todos los datos personales del
 * usuario autenticado: cuenta, comments, ratings, view-status,
 * favoritos, notas privadas, votos, sitios sugeridos, feature requests, notificaciones.
 *
 * No incluye datos derivados (ratings agregados, etc.) ni datos de
 * otros usuarios.
 */
export async function GET() {
  const auth = await requireAuth();
  if (!auth.authorized) return auth.response;

  const userId = auth.userId;

  const [
    user,
    comments,
    userRatings,
    viewStatuses,
    favorites,
    featureRequests,
    featureVotes,
    suggestedSites,
    notifications,
    seriesNotes,
    episodeNotes,
    trackingEvents,
    watchingPreferences,
    community,
  ] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerified: true,
        image: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.comment.findMany({ where: { userId } }),
    prisma.userRating.findMany({ where: { userId } }),
    prisma.viewStatus.findMany({ where: { userId } }),
    prisma.userFavorite.findMany({ where: { userId } }),
    prisma.featureRequest.findMany({
      where: { userId },
      omit: TEAM_ONLY_FIELDS,
    }),
    prisma.featureVote.findMany({ where: { userId } }),
    prisma.suggestedSite.findMany({ where: { userId } }),
    prisma.notification.findMany({ where: { userId } }),
    prisma.seriesNote.findMany({ where: { userId } }),
    prisma.episodeNote.findMany({ where: { userId } }),
    prisma.trackingEvent.findMany({ where: { userId } }),
    getWatchingPreferences(userId),
    getCommunityAccountExport(userId),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    schemaVersion: 1,
    user,
    comments,
    userRatings,
    viewStatuses,
    favorites,
    featureRequests,
    featureVotes,
    suggestedSites,
    notifications,
    seriesNotes,
    episodeNotes,
    trackingEvents,
    watchingPreferences,
    community,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="mundobl-data-${userId}.json"`,
      'Cache-Control': 'no-store',
    },
  });
}
