/**
 * Que es cada aviso y por que le llega a cada persona.
 *
 * Puro (sin Prisma): lo usan el server (filtro por preferencias antes de
 * crear el aviso o mandar el push) y /notificaciones (etiqueta, motivo y la
 * accion "no avisarme mas de esta serie").
 *
 * Motivo (16/12): en /notificaciones todo lo que no era comentario decia
 * "Aviso", sin explicar de donde salia. Juanjo vio el "Hoy sale capitulo de
 * X" de cada semana y no sabia que seguia esa serie.
 */

/** Por que te llego: una serie que seguis, tu rol, tu actividad, etc. */
export type NotificationReason =
  | 'followedSeries'
  | 'staff'
  | 'yourActivity'
  | 'achievement'
  | 'team'
  | 'other';

const REASON_BY_TYPE: Readonly<Record<string, NotificationReason>> = {
  air_day: 'followedSeries',
  season_added: 'followedSeries',
  episode_available: 'followedSeries',
  content_added: 'followedSeries',
  review_published: 'followedSeries',
  news_published: 'followedSeries',
  admin_comment: 'staff',
  admin_suggestion: 'staff',
  support_thread: 'staff',
  community_report: 'staff',
  comment_thread: 'yourActivity',
  support_reply: 'yourActivity',
  feature_status: 'yourActivity',
  feature_comment: 'yourActivity',
  feature_votes_milestone: 'yourActivity',
  series_suggestion_status: 'yourActivity',
  glossary_suggestion_status: 'yourActivity',
  achievement_unlocked: 'achievement',
  team_task: 'team',
};

export function notificationReason(type: string): NotificationReason {
  return REASON_BY_TYPE[type] ?? 'other';
}

/** Interruptores por tipo de NotificationPrefs. */
export interface NotificationTypePrefs {
  notifySeasonAdded: boolean;
  notifyAirDay: boolean;
  notifyContentAdded: boolean;
  notifyReviewPublished: boolean;
  notifyCommentReply: boolean;
  notifyAdminComments: boolean;
  notifyAchievements: boolean;
}

/**
 * Que interruptor apaga cada tipo. Un tipo que no esta aca no se puede
 * apagar por tipo (respuestas a tu soporte, tu feedback, tareas del equipo).
 * El capitulo disponible va con "nueva temporada": es la misma novedad de la
 * serie. El dia de estreno tiene el suyo porque es semanal.
 */
const PREF_BY_TYPE: Readonly<
  Partial<Record<string, keyof NotificationTypePrefs>>
> = {
  season_added: 'notifySeasonAdded',
  episode_available: 'notifySeasonAdded',
  air_day: 'notifyAirDay',
  content_added: 'notifyContentAdded',
  review_published: 'notifyReviewPublished',
  comment_thread: 'notifyCommentReply',
  admin_comment: 'notifyAdminComments',
  achievement_unlocked: 'notifyAchievements',
};

export function isTypeAllowedByPrefs(
  prefs: NotificationTypePrefs,
  type?: string
): boolean {
  if (!type) return true;
  const key = PREF_BY_TYPE[type];
  return key ? prefs[key] : true;
}

const SERIES_PATH = /^\/(?:series|ver)\/(\d+)(?:[-/?#]|$)/;

/**
 * La serie de un aviso de "serie que seguis", para poder dejar de seguirla
 * desde el aviso. El dia de estreno y el capitulo disponible la llevan al
 * principio del refId ("712:2026-12-14"); el resto, en el link a la ficha o
 * a /ver. Las noticias apuntan a /noticias y no la tienen.
 */
export function notificationSeriesId(notification: {
  type: string;
  refId: string | null;
  linkPath: string | null;
}): number | null {
  if (notificationReason(notification.type) !== 'followedSeries') return null;
  if (
    (notification.type === 'air_day' ||
      notification.type === 'episode_available') &&
    notification.refId
  ) {
    const id = parseInt(notification.refId.split(':')[0], 10);
    if (Number.isInteger(id) && id > 0) return id;
  }
  const match = notification.linkPath
    ? SERIES_PATH.exec(notification.linkPath)
    : null;
  return match ? parseInt(match[1], 10) : null;
}
