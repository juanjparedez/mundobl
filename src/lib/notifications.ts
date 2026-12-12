import { prisma } from './database';
import { isUserAllowedToReceiveInApp, sendPushToUser } from './web-push';
import { getVerUrl } from './slug';
import { formatEpisodeParam, type EpisodeRef } from './episode-param';
import { interpolateMessage } from './i18n-format';
import { loadLocaleMessages, type TranslationShape } from '@/i18n/messages';
import type { FeatureRequestStatus } from '@prisma/client';

interface CommentTarget {
  seriesId?: number;
  seasonId?: number;
  episodeId?: number;
}

interface NotifyParticipantsOpts {
  currentCommentId: number;
  currentUserId: string;
  target: CommentTarget;
  seriesIdForLink: number;
  excerpt: string;
}

/**
 * Avisa a todos los usuarios que comentaron antes en el mismo target
 * (serie, temporada o episodio), excluyendo al autor del comentario
 * actual y los comentarios privados. Es no-bloqueante y silencioso:
 * cualquier fallo se ignora para no romper la creación del comment.
 */
export async function notifyParticipantsOfNewComment(
  opts: NotifyParticipantsOpts
): Promise<void> {
  try {
    const where: CommentTarget & { id: { not: number }; isPrivate: false } = {
      ...opts.target,
      id: { not: opts.currentCommentId },
      isPrivate: false,
    };

    const earlier = await prisma.comment.findMany({
      where,
      select: { userId: true },
      distinct: ['userId'],
    });

    const recipients = new Set<string>();
    for (const c of earlier) {
      if (c.userId && c.userId !== opts.currentUserId) {
        recipients.add(c.userId);
      }
    }
    if (recipients.size === 0) return;

    const linkPath = `/series/${opts.seriesIdForLink}`;
    await Promise.all(
      Array.from(recipients).map((userId) =>
        notifyUser({
          userId,
          type: 'comment_thread',
          title: 'Nueva respuesta en una serie que comentaste',
          body: opts.excerpt,
          linkPath,
          refType: 'comment_thread',
          refId: `${opts.target.seriesId ?? ''}:${opts.target.seasonId ?? ''}:${opts.target.episodeId ?? ''}`,
        })
      )
    );
  } catch {
    /* never block the main op */
  }
}

interface NotifyAdminsOpts {
  currentCommentId: number;
  currentUserId: string;
  authorName?: string | null;
  seriesId: number;
  seriesTitle?: string;
  excerpt: string;
  isReply?: boolean;
}

/**
 * Notifica a todos los administradores y moderadores cuando alguien
 * publica un comentario o respuesta pública en la plataforma.
 */
export async function notifyAdminsOfNewComment(
  opts: NotifyAdminsOpts
): Promise<void> {
  try {
    const admins = await prisma.user.findMany({
      where: {
        role: { in: ['ADMIN', 'MODERATOR'] },
        id: { not: opts.currentUserId },
      },
      select: { id: true },
    });

    if (admins.length === 0) return;

    const linkPath = `/series/${opts.seriesId}`;
    const author = opts.authorName ? opts.authorName : 'Un usuario';
    const title = opts.isReply
      ? `💬 Respuesta a comentario en ${opts.seriesTitle ?? 'la plataforma'}`
      : `💬 Nuevo comentario en ${opts.seriesTitle ?? 'la plataforma'}`;
    const body = `${author}: "${opts.excerpt}"`;

    await Promise.all(
      admins.map((admin) =>
        notifyUser({
          userId: admin.id,
          type: 'admin_comment',
          title,
          body,
          linkPath,
          refType: 'admin_comment',
          refId: opts.currentCommentId,
        })
      )
    );
  } catch {
    /* never block the main op */
  }
}

interface NotifyAdminsSuggestionOpts {
  suggestionId: number;
  seriesId: number;
  seriesTitle?: string;
  authorName?: string | null;
  suggestionType: string;
  excerpt: string;
}

export async function notifyAdminsOfSuggestion(
  opts: NotifyAdminsSuggestionOpts
): Promise<void> {
  try {
    const admins = await prisma.user.findMany({
      where: {
        role: { in: ['ADMIN', 'MODERATOR'] },
      },
      select: { id: true },
    });

    if (admins.length === 0) return;

    const linkPath = `/admin/series/${opts.seriesId}/editar`;
    const author = opts.authorName || 'Un usuario de la comunidad';
    const title = `💡 Sugerencia para ${opts.seriesTitle || 'una serie'}`;
    const body = `${author} (${opts.suggestionType}): "${opts.excerpt}"`;

    await Promise.all(
      admins.map((admin) =>
        notifyUser({
          userId: admin.id,
          type: 'admin_suggestion',
          title,
          body,
          linkPath,
          refType: 'admin_suggestion',
          refId: opts.suggestionId,
        })
      )
    );
  } catch {
    /* never block */
  }
}

interface NotifySupportThreadOpts {
  threadId: number;
  subject: string;
  excerpt: string;
  authorId: string;
  isReply?: boolean;
}

/**
 * Avisa a curaduria (admins y moderadores) de una consulta privada de un
 * colaborador. Se excluye al autor por si el que escribe es un admin
 * probando el panel. No-bloqueante: un fallo no debe tumbar el envio del
 * mensaje, que ya quedo guardado.
 */
export async function notifyStaffOfSupportThread(
  opts: NotifySupportThreadOpts
): Promise<void> {
  try {
    const staff = await prisma.user.findMany({
      where: {
        role: { in: ['ADMIN', 'MODERATOR'] },
        id: { not: opts.authorId },
      },
      select: { id: true },
    });
    if (staff.length === 0) return;

    const title = opts.isReply
      ? `Respuesta en la consulta: "${opts.subject}"`
      : `Consulta nueva de un colaborador: "${opts.subject}"`;

    await Promise.all(
      staff.map((member) =>
        notifyUser({
          userId: member.id,
          type: 'support_thread',
          title,
          body: opts.excerpt,
          linkPath: `/admin/soporte/${opts.threadId}`,
          refType: 'support_thread',
          refId: opts.threadId,
        })
      )
    );
  } catch {
    /* never block the main op */
  }
}

/**
 * Avisa a ADMIN/MODERATOR de una denuncia nueva en Comunidad. Sin esto la
 * cola de /admin/comunidad solo se ve si alguien entra a mirarla.
 */
export async function notifyStaffOfCommunityReport(
  reportId: string,
  reporterId: string
): Promise<void> {
  try {
    const staff = await prisma.user.findMany({
      where: {
        role: { in: ['ADMIN', 'MODERATOR'] },
        banned: false,
        id: { not: reporterId },
      },
      select: { id: true },
    });
    await Promise.all(
      staff.map((member) =>
        notifyUser({
          userId: member.id,
          type: 'community_report',
          title: 'Denuncia nueva en Comunidad',
          linkPath: '/admin/comunidad',
          refType: 'community_report',
          refId: reportId,
        })
      )
    );
  } catch (error) {
    console.error('Community report notification failed', error);
  }
}

interface NotifyParentAuthorOpts {
  parentCommentId: number;
  currentCommentId: number;
  currentUserId: string;
  authorName?: string | null;
  seriesId: number;
  seriesTitle?: string;
  excerpt: string;
}

/**
 * Notifica al autor de un comentario padre cuando alguien le responde directamente.
 */
export async function notifyParentAuthorOfReply(
  opts: NotifyParentAuthorOpts
): Promise<void> {
  try {
    const parent = await prisma.comment.findUnique({
      where: { id: opts.parentCommentId },
      select: { userId: true },
    });

    if (!parent || !parent.userId || parent.userId === opts.currentUserId) {
      return;
    }

    const author = opts.authorName ? opts.authorName : 'Un usuario';
    const linkPath = `/series/${opts.seriesId}`;

    await notifyUser({
      userId: parent.userId,
      type: 'comment_thread',
      title: `💬 ${author} respondió a tu comentario`,
      body: opts.excerpt,
      linkPath,
      refType: 'comment_reply',
      refId: opts.currentCommentId,
    });
  } catch {
    /* never block the main op */
  }
}

export interface NotificationInput {
  userId: string;
  type: string;
  title: string;
  body?: string;
  linkPath?: string;
  refType?: string;
  refId?: string | number;
  /** false: solo el inbox, sin Web Push. Default true. */
  push?: boolean;
}

/**
 * Crea una notificación in-app + intenta enviar Web Push si el usuario
 * tiene suscripcion activa y sus preferencias lo permiten.
 *
 * Idempotente: si ya existe una con (userId, type, refType, refId) NO
 * LEÍDA, no crea otra duplicada. Esto evita que un mismo evento que se
 * reprocesa varias veces genere ruido visual.
 *
 * El envio de push es no-bloqueante para el llamador en el sentido de
 * que sus errores no rompen el flujo principal — pero si lo awaiteamos
 * para que en route handlers que terminan rapido no se cancele el
 * background work cuando vercel cierra la lambda.
 */
export async function notifyUser(input: NotificationInput): Promise<void> {
  const refIdStr = input.refId !== undefined ? String(input.refId) : undefined;

  // Respetar preferencias por tipo: si el usuario apago el tipo,
  // no creamos ni in-app ni push.
  const allowedInApp = await isUserAllowedToReceiveInApp(
    input.userId,
    input.type
  );
  if (!allowedInApp) return;

  if (input.refType && refIdStr) {
    const existing = await prisma.notification.findFirst({
      where: {
        userId: input.userId,
        type: input.type,
        refType: input.refType,
        refId: refIdStr,
        readAt: null,
      },
      select: { id: true },
    });
    if (existing) return;
  }

  await prisma.notification.create({
    data: {
      userId: input.userId,
      type: input.type,
      title: input.title,
      body: input.body ?? null,
      linkPath: input.linkPath ?? null,
      refType: input.refType ?? null,
      refId: refIdStr ?? null,
    },
  });

  if (input.push === false) return;

  // Web Push: respeta preferencias internas (push enabled, quiet hours,
  // tipo de evento) y borra suscripciones expiradas automaticamente.
  await sendPushToUser(input.userId, {
    title: input.title,
    body: input.body ?? '',
    url: input.linkPath ?? '/notificaciones',
    type: input.type,
    tag: input.refType && refIdStr ? `${input.refType}-${refIdStr}` : undefined,
  }).catch(() => undefined);
}

// Mismas etiquetas que muestra /feedback.
const FEATURE_STATUS_LABEL_KEYS: Record<
  FeatureRequestStatus,
  keyof TranslationShape['feedback']
> = {
  OPEN: 'statusPendiente',
  IN_PROGRESS: 'statusEnProgreso',
  COMPLETED: 'statusCompletado',
  REJECTED: 'statusDescartado',
};

/**
 * Avisa al autor de una solicitud de /feedback que cambio su estado. Se
 * guarda en español, como el resto de los avisos.
 */
export async function notifyFeatureRequestStatus(opts: {
  userId: string;
  requestId: number;
  requestTitle: string;
  status: FeatureRequestStatus;
}): Promise<void> {
  const { feedback } = await loadLocaleMessages('es');
  await notifyUser({
    userId: opts.userId,
    type: 'feature_status',
    title: interpolateMessage(feedback.statusNotificationTitle, {
      title: opts.requestTitle,
    }),
    body: interpolateMessage(feedback.statusNotificationBody, {
      status: feedback[FEATURE_STATUS_LABEL_KEYS[opts.status]],
    }),
    linkPath: '/feedback',
    refType: 'feature_request',
    refId: opts.requestId,
  });
}

/**
 * Avisa al autor de una solicitud de /feedback que alguien comento en ella.
 * Las notas internas del equipo nunca llaman a esto.
 */
export async function notifyFeatureRequestComment(opts: {
  userId: string;
  requestId: number;
  requestTitle: string;
  body: string;
  fromTeam: boolean;
}): Promise<void> {
  await notifyUser({
    userId: opts.userId,
    type: 'feature_comment',
    title: opts.fromTeam
      ? `Respuesta del equipo en tu solicitud: "${opts.requestTitle}"`
      : `Nuevo comentario en tu solicitud: "${opts.requestTitle}"`,
    body: opts.body.substring(0, 100),
    linkPath: '/feedback?tab=mis-solicitudes',
    refType: 'feature_request',
    refId: opts.requestId,
  });
}

interface NotifySeriesSubscribersOpts {
  seriesId: number;
  type: string;
  title: string;
  body?: string;
  refType?: string;
  refId?: string | number;
  excludeUserId?: string;
  /** Adonde lleva el aviso. Default: la ficha de la serie. */
  linkPath?: string;
}

/**
 * Avisa a todos los usuarios suscritos a una serie. No-bloqueante y
 * silencioso: errores se ignoran para no romper la creacion del recurso
 * que disparo el aviso. El link siempre apunta a la pagina de la serie.
 */
export async function notifySeriesSubscribers(
  opts: NotifySeriesSubscribersOpts
): Promise<void> {
  try {
    const subscribers = await prisma.seriesSubscription.findMany({
      where: { seriesId: opts.seriesId },
      select: { userId: true },
    });
    const recipients = subscribers
      .map((s) => s.userId)
      .filter((id) => id !== opts.excludeUserId);
    if (recipients.length === 0) return;

    const linkPath = opts.linkPath ?? `/series/${opts.seriesId}`;
    await Promise.all(
      recipients.map((userId) =>
        notifyUser({
          userId,
          type: opts.type,
          title: opts.title,
          body: opts.body,
          linkPath,
          refType: opts.refType,
          refId: opts.refId,
        })
      )
    );
  } catch {
    /* never block the main op */
  }
}

/**
 * Aviso de capitulo disponible: a quienes siguen una serie, cuando uno o mas
 * episodios PASAN a poder verse en MundoBL (reciben su video).
 *
 * Dice solo lo que sabemos: que ya esta aca. Nunca "salio el capitulo", porque
 * la fecha real de emision no la tenemos. Habla de "videos" y no de
 * "capitulos" a proposito: hay series que suben cada capitulo partido en 4
 * videos, y "4 capitulos nuevos" seria mentira. Lleva al primero de los
 * nuevos en /ver.
 *
 * Llamarlo DESPUES de confirmar la escritura (fuera de la transaccion): si la
 * transaccion vuelve atras, no hay que avisar nada.
 */
export async function notifyEpisodesAvailable(opts: {
  seriesId: number;
  seriesTitle: string;
  episodes: EpisodeRef[];
}): Promise<void> {
  if (opts.episodes.length === 0) return;

  const ordered = [...opts.episodes].sort(
    (a, b) =>
      a.seasonNumber - b.seasonNumber || a.episodeNumber - b.episodeNumber
  );
  const first = ordered[0];
  const last = ordered[ordered.length - 1];
  const n = ordered.length;

  await notifySeriesSubscribers({
    seriesId: opts.seriesId,
    type: 'episode_available',
    title:
      n === 1
        ? `Hay un video nuevo de ${opts.seriesTitle} para ver en MundoBL`
        : `Hay ${n} videos nuevos de ${opts.seriesTitle} para ver en MundoBL`,
    linkPath: getVerUrl(opts.seriesId, opts.seriesTitle, first),
    refType: 'episode_available',
    refId: `${opts.seriesId}:${formatEpisodeParam(first)}-${formatEpisodeParam(last)}:${n}`,
  });
}
