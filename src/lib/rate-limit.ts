/**
 * Helpers livianos de rate limiting basados en conteos de Prisma sobre
 * la propia tabla afectada — no requiere tabla auxiliar. Cada helper es
 * especifico a una accion. Para algo mas general (multiples acciones por
 * user), considerar Redis o una tabla UserActionLog.
 */

import { prisma } from './database';

export interface RateLimitOk {
  ok: true;
}

export interface RateLimitBlocked {
  ok: false;
  reason: string;
  retryAfterSeconds: number;
}

export type RateLimitResult = RateLimitOk | RateLimitBlocked;

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

const PER_HOUR = 5;
const PER_DAY = 20;

/**
 * Core genérico: cuenta acciones del usuario en las ventanas de 1h y 1 día
 * usando un contador provisto por el caller (una `prisma.<model>.count`).
 */
async function checkWindowedRateLimit(
  countSince: (since: Date) => Promise<number>,
  opts: { perHour: number; perDay: number; hourMsg: string; dayMsg: string }
): Promise<RateLimitResult> {
  const now = Date.now();
  const [hourly, daily] = await Promise.all([
    countSince(new Date(now - HOUR_MS)),
    countSince(new Date(now - DAY_MS)),
  ]);

  if (hourly >= opts.perHour) {
    return {
      ok: false,
      reason: opts.hourMsg,
      retryAfterSeconds: Math.ceil(HOUR_MS / 1000),
    };
  }
  if (daily >= opts.perDay) {
    return {
      ok: false,
      reason: opts.dayMsg,
      retryAfterSeconds: Math.ceil(DAY_MS / 1000),
    };
  }
  return { ok: true };
}

const COMMENTS_PER_HOUR = 20;
const COMMENTS_PER_DAY = 100;
const FEATURE_REQUESTS_PER_HOUR = 10;
const FEATURE_REQUESTS_PER_DAY = 30;

/**
 * Cupo diario que le queda al usuario. Lo usa la importacion de respaldos
 * (/api/user/account/import), que crea en lote: sin este tope, importar era
 * una forma de saltarse el limite de los endpoints normales.
 */
async function remainingDaily(
  countSince: (since: Date) => Promise<number>,
  perDay: number
): Promise<number> {
  const used = await countSince(new Date(Date.now() - DAY_MS));
  return Math.max(0, perDay - used);
}

export function remainingDailyComments(userId: string): Promise<number> {
  return remainingDaily(
    (since) =>
      prisma.comment.count({ where: { userId, createdAt: { gte: since } } }),
    COMMENTS_PER_DAY
  );
}

export function remainingDailyFeatureRequests(userId: string): Promise<number> {
  return remainingDaily(
    (since) =>
      prisma.featureRequest.count({
        where: { userId, createdAt: { gte: since } },
      }),
    FEATURE_REQUESTS_PER_DAY
  );
}

/**
 * Limita creación de comentarios por usuario (anti-spam): 20/hora, 100/día.
 */
export function checkCommentRateLimit(
  userId: string
): Promise<RateLimitResult> {
  return checkWindowedRateLimit(
    (since) =>
      prisma.comment.count({
        where: { userId, createdAt: { gte: since } },
      }),
    {
      perHour: COMMENTS_PER_HOUR,
      perDay: COMMENTS_PER_DAY,
      hourMsg: 'Demasiados comentarios en poco tiempo. Esperá un momento.',
      dayMsg: 'Alcanzaste el máximo de comentarios por hoy.',
    }
  );
}

/**
 * Limita creación de solicitudes de feedback por usuario: 10/hora, 30/día.
 */
export function checkFeatureRequestRateLimit(
  userId: string
): Promise<RateLimitResult> {
  return checkWindowedRateLimit(
    (since) =>
      prisma.featureRequest.count({
        where: { userId, createdAt: { gte: since } },
      }),
    {
      perHour: FEATURE_REQUESTS_PER_HOUR,
      perDay: FEATURE_REQUESTS_PER_DAY,
      hourMsg: 'Demasiadas solicitudes en poco tiempo. Esperá un momento.',
      dayMsg: 'Alcanzaste el máximo de solicitudes por hoy.',
    }
  );
}

/**
 * Limita creación de comentarios en feature requests: 20/hora, 100/día.
 */
export function checkFeatureRequestCommentRateLimit(
  userId: string
): Promise<RateLimitResult> {
  return checkWindowedRateLimit(
    (since) =>
      prisma.featureRequestComment.count({
        where: { userId, createdAt: { gte: since } },
      }),
    {
      perHour: 20,
      perDay: 100,
      hourMsg: 'Demasiados comentarios en poco tiempo. Esperá un momento.',
      dayMsg: 'Alcanzaste el máximo de comentarios por hoy.',
    }
  );
}

/**
 * Limita aportes de series USER_EMBED por usuario: max 5 por hora,
 * 20 por dia. Se calcula contando Series del submitter con createdAt
 * dentro de la ventana.
 */
export async function checkUserEmbedRateLimit(
  userId: string
): Promise<RateLimitResult> {
  const now = Date.now();
  const oneHourAgo = new Date(now - HOUR_MS);
  const oneDayAgo = new Date(now - DAY_MS);

  const [hourlyCount, dailyCount] = await Promise.all([
    prisma.series.count({
      where: { submittedById: userId, createdAt: { gte: oneHourAgo } },
    }),
    prisma.series.count({
      where: { submittedById: userId, createdAt: { gte: oneDayAgo } },
    }),
  ]);

  if (hourlyCount >= PER_HOUR) {
    return {
      ok: false,
      reason: `Maximo ${PER_HOUR} aportes por hora. Esperá un rato.`,
      retryAfterSeconds: Math.ceil(HOUR_MS / 1000),
    };
  }
  if (dailyCount >= PER_DAY) {
    return {
      ok: false,
      reason: `Maximo ${PER_DAY} aportes por dia. Volvé manana.`,
      retryAfterSeconds: Math.ceil(DAY_MS / 1000),
    };
  }

  return { ok: true };
}

// Colaboradores externos (rol COLLABORATOR) suben su catalogo completo en
// pocas sesiones via el importer de playlists — el limite pensado para
// aportes sueltos de un usuario comun (5/h) los trabaria. Tope mas amplio,
// solo diario, para permitir una sesion grande de carga sin dejarlo abierto
// del todo (protege cuota de YouTube API y la base).
const COLLABORATOR_PER_DAY = 200;

/**
 * Limita series USER_EMBED creadas por dia por un colaborador externo
 * (rol COLLABORATOR) via el importer de playlists en /admin/colaborador.
 */
export async function checkCollaboratorImportRateLimit(
  userId: string
): Promise<RateLimitResult> {
  const oneDayAgo = new Date(Date.now() - DAY_MS);

  const dailyCount = await prisma.series.count({
    where: { submittedById: userId, createdAt: { gte: oneDayAgo } },
  });

  if (dailyCount >= COLLABORATOR_PER_DAY) {
    return {
      ok: false,
      reason: `Maximo ${COLLABORATOR_PER_DAY} series por dia. Volvé mañana o pedile a un admin que ajuste el limite.`,
      retryAfterSeconds: Math.ceil(DAY_MS / 1000),
    };
  }

  return { ok: true };
}
