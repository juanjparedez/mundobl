import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

/**
 * Chequeo compartido de /api/cron/*: `Authorization: Bearer <CRON_SECRET>`,
 * comparado en tiempo constante. Devuelve la respuesta de error, o null si el
 * request esta autorizado.
 */
export function rejectUnauthorizedCron(request: Request): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret)
    return NextResponse.json(
      { error: 'CRON_SECRET no configurado.' },
      { status: 503 }
    );
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  // timingSafeEqual explota si los largos difieren: hay que chequearlo antes.
  if (given.length !== expected.length || !timingSafeEqual(given, expected))
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  return null;
}
