/**
 * Formas JSON del tablero (lo que viaja al cliente). Se derivan de los
 * selects del repositorio: si cambia un select, cambian estos tipos.
 */
import type { TeamTaskCard, TeamTaskDetail } from './task-repository';

/** Date -> string, recursivo: lo que deja JSON.stringify. */
export type Jsonified<T> = T extends Date
  ? string
  : T extends (infer U)[]
    ? Jsonified<U>[]
    : T extends object
      ? { [K in keyof T]: Jsonified<T[K]> }
      : T;

export type TaskCardData = Jsonified<TeamTaskCard>;
export type TaskDetailData = Jsonified<TeamTaskDetail>;
export type TaskCommentData = TaskDetailData['comments'][number];
export type TaskActivityData = TaskDetailData['activity'][number];
export type TaskPerson = NonNullable<TaskCardData['assignedTo']>;

export interface TeamMember {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

/** Para pasar datos de un Server Component a uno de cliente. */
export function toJson<T>(value: T): Jsonified<T> {
  return JSON.parse(JSON.stringify(value)) as Jsonified<T>;
}

export function personLabel(
  person: { name: string | null; email: string | null } | null | undefined
): string {
  return person?.name ?? person?.email ?? '';
}
