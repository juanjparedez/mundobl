/**
 * Tablero interno de tareas del equipo (/admin/feedback).
 *
 * Una tarea es una fila de FeatureRequest. `stage` es la columna del tablero
 * (fuente de verdad del equipo) y `status` es lo que ve la comunidad en
 * /feedback. `status` SIEMPRE se deriva de `stage` con `statusForStage`, asi
 * el tablero puede tener mas columnas sin cambiar nada de lo publico.
 *
 * Modulo puro: lo usan el servidor y el cliente.
 */

export const TASK_STAGES = [
  'BACKLOG',
  'READY',
  'IN_PROGRESS',
  'IN_REVIEW',
  'DONE',
  'DISCARDED',
] as const;
export type TaskStage = (typeof TASK_STAGES)[number];

/** Columnas visibles del tablero. DISCARDED se elige desde la ficha. */
export const BOARD_STAGES: readonly TaskStage[] = [
  'BACKLOG',
  'READY',
  'IN_PROGRESS',
  'IN_REVIEW',
  'DONE',
];

export const PUBLIC_STATUSES = [
  'OPEN',
  'IN_PROGRESS',
  'COMPLETED',
  'REJECTED',
] as const;
export type PublicStatus = (typeof PUBLIC_STATUSES)[number];

export const TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

/** El sombrero con el que se toma la tarea: roles sin fronteras. */
export const TASK_DISCIPLINES = ['QA', 'DESIGN', 'PRODUCT', 'DEV'] as const;
export type TaskDiscipline = (typeof TASK_DISCIPLINES)[number];

/**
 * bug/feature/idea llegan tambien de la comunidad y se ven en /feedback.
 * task/decision/epic son solo del equipo: GET /api/feature-requests filtra por
 * los tipos publicos, asi que nunca salen del admin.
 */
export const PUBLIC_TASK_TYPES = ['bug', 'feature', 'idea'] as const;
export const TEAM_TASK_TYPES = ['task', 'decision', 'epic'] as const;
export const TASK_TYPES = [...PUBLIC_TASK_TYPES, ...TEAM_TASK_TYPES] as const;
export type TaskType = (typeof TASK_TYPES)[number];

/**
 * Lo unico que se ve en /feedback: pedidos de la comunidad (official = false)
 * de un tipo publico. Toda tarea creada por el equipo (official = true) es
 * interna y solo la ven los ADMIN en /admin/feedback.
 */
export const PUBLIC_REQUEST_WHERE = {
  official: false,
  type: { in: [...PUBLIC_TASK_TYPES] },
};

export const TASK_CATEGORIES = [
  'GENERAL',
  'FRONTEND',
  'BACKEND',
  'CATALOG',
  'UI',
  'INFRA',
] as const;
export type TaskCategory = (typeof TASK_CATEGORIES)[number];

/** Campos que nunca salen del admin (endpoints publicos y export de cuenta). */
export const TEAM_ONLY_FIELDS = {
  stage: true,
  discipline: true,
  acceptanceCriteria: true,
  aiContext: true,
  githubUrl: true,
  parentId: true,
} as const;

const STATUS_BY_STAGE: Record<TaskStage, PublicStatus> = {
  BACKLOG: 'OPEN',
  READY: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  IN_REVIEW: 'IN_PROGRESS',
  DONE: 'COMPLETED',
  DISCARDED: 'REJECTED',
};

export function statusForStage(stage: TaskStage): PublicStatus {
  return STATUS_BY_STAGE[stage];
}

/**
 * Columna para un cambio de `status` hecho por fuera del tablero. Si la
 * columna actual ya corresponde a ese status se conserva (READY sigue en
 * READY si alguien vuelve a marcarla OPEN).
 */
export function stageForStatus(
  status: PublicStatus,
  current: TaskStage
): TaskStage {
  if (statusForStage(current) === status) return current;
  const first = TASK_STAGES.find((stage) => statusForStage(stage) === status);
  return first ?? current;
}

/** Clave corta para ramas, PRs y charlas: MBL-42. */
export const TASK_KEY_PREFIX = 'MBL';

export function taskKey(id: number): string {
  return `${TASK_KEY_PREFIX}-${id}`;
}

/** Acepta "MBL-42", "mbl 42", "#42" o "42". */
export function parseTaskKey(raw: string): number | null {
  const match = /^\s*(?:mbl[-\s]?|#)?(\d{1,9})\s*$/i.exec(raw);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/** Rama sugerida: mbl-42-titulo-corto (ASCII, sin acentos). */
export function taskBranchName(id: number, title: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .slice(0, 6)
    .join('-');
  return slug ? `mbl-${id}-${slug}` : `mbl-${id}`;
}

export function isTaskStage(value: unknown): value is TaskStage {
  return TASK_STAGES.includes(value as TaskStage);
}
export function isPublicStatus(value: unknown): value is PublicStatus {
  return PUBLIC_STATUSES.includes(value as PublicStatus);
}
export function isTaskPriority(value: unknown): value is TaskPriority {
  return TASK_PRIORITIES.includes(value as TaskPriority);
}
export function isTaskDiscipline(value: unknown): value is TaskDiscipline {
  return TASK_DISCIPLINES.includes(value as TaskDiscipline);
}
export function isTaskType(value: unknown): value is TaskType {
  return TASK_TYPES.includes(value as TaskType);
}
export function isTeamOnlyType(type: string): boolean {
  return (TEAM_TASK_TYPES as readonly string[]).includes(type);
}
export function isTaskCategory(value: unknown): value is TaskCategory {
  return TASK_CATEGORIES.includes(value as TaskCategory);
}
