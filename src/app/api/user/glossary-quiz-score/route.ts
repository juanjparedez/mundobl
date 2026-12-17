import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';
import { requireAuth } from '@/lib/auth-helpers';
import { awardAchievementsAfterResponse } from '@/lib/achievement-store';
import { GLOSSARY_QUIZ_LENGTH } from '@/lib/achievements';

/**
 * GET /api/user/glossary-quiz-score
 * Devuelve el mejor puntaje guardado del usuario logueado (o null si
 * todavía no jugó estando logueado). Usado por GlosarioQuiz.tsx para
 * hidratar el "mejor puntaje" al montar, mezclándolo con el local de
 * useBestScore (por si jugó antes desde otro dispositivo).
 */
export async function GET() {
  const authResult = await requireAuth();
  if (!authResult.authorized) return authResult.response;

  const user = await prisma.user.findUnique({
    where: { id: authResult.userId },
    select: { glossaryQuizBestScore: true },
  });

  return NextResponse.json({
    glossaryQuizBestScore: user?.glossaryQuizBestScore ?? null,
  });
}

/**
 * PATCH /api/user/glossary-quiz-score
 * Body: { score: number, total?: number }
 *
 * Registra una ronda terminada de la trivia del Glosario Cultural: suma
 * una ronda jugada, una perfecta si acerto todas las preguntas de una
 * ronda completa, y sube el mejor puntaje si lo supero (nunca lo baja).
 * GlosarioQuiz.tsx llama esto al terminar cada ronda cuando hay sesion;
 * sin sesion sigue usando localStorage como antes. `total` falta en
 * clientes viejos: ahi se asume una ronda completa.
 */
export async function PATCH(request: NextRequest) {
  const authResult = await requireAuth();
  if (!authResult.authorized) return authResult.response;

  let body: { score?: unknown; total?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  const score = typeof body.score === 'number' ? Math.floor(body.score) : NaN;
  const total =
    body.total === undefined
      ? GLOSSARY_QUIZ_LENGTH
      : typeof body.total === 'number'
        ? Math.floor(body.total)
        : NaN;
  if (
    !Number.isFinite(score) ||
    !Number.isFinite(total) ||
    total < 1 ||
    total > GLOSSARY_QUIZ_LENGTH ||
    score < 0 ||
    score > total
  ) {
    return NextResponse.json({ error: 'score inválido.' }, { status: 400 });
  }

  const perfect = total === GLOSSARY_QUIZ_LENGTH && score === total;
  const current = await prisma.user.findUnique({
    where: { id: authResult.userId },
    select: { glossaryQuizBestScore: true },
  });
  const best = current?.glossaryQuizBestScore ?? null;
  const improved = best === null || score > best;

  const updated = await prisma.user.update({
    where: { id: authResult.userId },
    data: {
      glossaryQuizRounds: { increment: 1 },
      ...(perfect ? { glossaryQuizPerfectRounds: { increment: 1 } } : {}),
      ...(improved ? { glossaryQuizBestScore: score } : {}),
    },
    select: { glossaryQuizBestScore: true },
  });

  awardAchievementsAfterResponse(authResult.userId, [
    'triviaScore',
    'triviaRounds',
    'triviaPerfect',
  ]);
  return NextResponse.json(updated);
}
