/** Respuestas compartidas por los endpoints de /api/admin/feedback. */
import { NextResponse } from 'next/server';
import { TeamTaskError } from './task-repository';

/** Solo ADMIN: el tablero es la herramienta interna del equipo. */
export const TEAM_TASK_ROLES = ['ADMIN'] as const;

export function parseTaskId(raw: string): number | null {
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function readJsonObject(
  request: Request
): Promise<Record<string, unknown> | null> {
  const body: unknown = await request.json().catch(() => null);
  return body && typeof body === 'object' && !Array.isArray(body)
    ? (body as Record<string, unknown>)
    : null;
}

export function badRequest(): NextResponse {
  return NextResponse.json({ error: 'invalid' }, { status: 400 });
}

export function taskErrorResponse(scope: string, error: unknown): NextResponse {
  if (error instanceof TeamTaskError) {
    return NextResponse.json({ error: error.code }, { status: error.status });
  }
  console.error(`[${scope}]`, error);
  return NextResponse.json({ error: 'internal' }, { status: 500 });
}
