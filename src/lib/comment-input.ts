import { prisma } from './database';

/** Mismo tope que el textarea de los comentarios y que /api/user/comments. */
export const MAX_COMMENT_LENGTH = 2000;

/** Texto de un comentario ya recortado, o null si falta o se pasa del tope. */
export function parseCommentContent(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const content = value.trim();
  return content && content.length <= MAX_COMMENT_LENGTH ? content : null;
}

export type CommentTarget =
  | { seriesId: number }
  | { seasonId: number }
  | { episodeId: number };

/**
 * Valida el `parentId` de una respuesta: tiene que ser un comentario raiz del
 * mismo objetivo (serie/temporada/episodio) y visible para quien responde.
 * Devuelve null si no es respuesta y `false` si el padre no vale.
 */
export async function resolveCommentParent(
  parentId: unknown,
  target: CommentTarget,
  userId: string
): Promise<number | null | false> {
  if (parentId === undefined || parentId === null) return null;
  if (typeof parentId !== 'number' || !Number.isSafeInteger(parentId))
    return false;
  if (parentId <= 0) return null;
  const parent = await prisma.comment.findFirst({
    where: {
      id: parentId,
      ...target,
      parentId: null,
      OR: [{ isPrivate: false }, { userId }],
    },
    select: { id: true },
  });
  return parent ? parent.id : false;
}
