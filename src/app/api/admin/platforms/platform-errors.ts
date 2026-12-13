import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';

/** Slug repetido (P2002) o fila inexistente (P2025) con codigos claros. */
export function platformWriteError(error: unknown): NextResponse {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002')
      return NextResponse.json({ error: 'slugTaken' }, { status: 409 });
    if (error.code === 'P2025')
      return NextResponse.json({ error: 'notFound' }, { status: 404 });
  }
  console.error('Error al guardar plataforma:', error);
  return NextResponse.json({ error: 'saveError' }, { status: 500 });
}
