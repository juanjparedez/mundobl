/**
 * Persistencia cross-device de layouts de dashboard.
 *
 * GET /api/user/dashboards/[key] → devuelve { layouts } o 404
 * PUT /api/user/dashboards/[key] body: { layouts } → upsert
 * DELETE /api/user/dashboards/[key] → borra (vuelve al default del cliente)
 *
 * Toda la persistencia esta scoped por userId (extraido de session).
 * Si el usuario no esta autenticado, 401 (baneado: 403) — el hook useDashboardLayout
 * cae a localStorage y no llama a estos endpoints.
 */
import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { prisma } from '@/lib/database';

const MAX_KEY_LEN = 64;
// Topes contra el abuso de almacenamiento: un layout real ocupa ~1-3 KB y
// cada usuario tiene unos pocos tableros (admin, catalogo, ficha, tabs de
// perfil).
const MAX_LAYOUTS_BYTES = 32 * 1024;
const MAX_DASHBOARDS_PER_USER = 30;

function isValidKey(key: string): boolean {
  if (typeof key !== 'string' || key.length === 0 || key.length > MAX_KEY_LEN) {
    return false;
  }
  return /^[a-zA-Z0-9_-]+$/.test(key);
}

interface RouteContext {
  params: Promise<{ key: string }>;
}

export async function GET(_req: Request, context: RouteContext) {
  const authResult = await requireAuth();
  if (!authResult.authorized) return authResult.response;
  const { userId } = authResult;
  const { key } = await context.params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: 'invalid_key' }, { status: 400 });
  }

  const row = await prisma.userDashboardLayout.findUnique({
    where: {
      userId_dashboardKey: { userId: userId, dashboardKey: key },
    },
  });

  if (!row) {
    return NextResponse.json({ layouts: null }, { status: 200 });
  }
  return NextResponse.json({ layouts: row.layouts }, { status: 200 });
}

export async function PUT(req: Request, context: RouteContext) {
  const authResult = await requireAuth();
  if (!authResult.authorized) return authResult.response;
  const { userId } = authResult;
  const { key } = await context.params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: 'invalid_key' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }
  if (
    !body ||
    typeof body !== 'object' ||
    !('layouts' in body) ||
    !body.layouts ||
    typeof body.layouts !== 'object'
  ) {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }

  const layouts = (body as { layouts: object }).layouts;
  if (JSON.stringify(layouts).length > MAX_LAYOUTS_BYTES) {
    return NextResponse.json({ error: 'too_large' }, { status: 413 });
  }

  const [existing, total] = await Promise.all([
    prisma.userDashboardLayout.findUnique({
      where: { userId_dashboardKey: { userId, dashboardKey: key } },
      select: { id: true },
    }),
    prisma.userDashboardLayout.count({ where: { userId } }),
  ]);
  if (!existing && total >= MAX_DASHBOARDS_PER_USER) {
    return NextResponse.json({ error: 'too_many' }, { status: 409 });
  }

  await prisma.userDashboardLayout.upsert({
    where: {
      userId_dashboardKey: { userId: userId, dashboardKey: key },
    },
    create: {
      userId: userId,
      dashboardKey: key,
      layouts: layouts as never,
    },
    update: {
      layouts: layouts as never,
    },
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}

export async function DELETE(_req: Request, context: RouteContext) {
  const authResult = await requireAuth();
  if (!authResult.authorized) return authResult.response;
  const { userId } = authResult;
  const { key } = await context.params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: 'invalid_key' }, { status: 400 });
  }

  await prisma.userDashboardLayout.deleteMany({
    where: { userId: userId, dashboardKey: key },
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}
