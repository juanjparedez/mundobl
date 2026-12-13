/**
 * Validacion de lo que manda el tablero del equipo. Devuelve datos limpios o
 * null: los endpoints responden 400 sin intentar adivinar.
 */
import {
  isPublicStatus,
  isTaskCategory,
  isTaskDiscipline,
  isTaskPriority,
  isTaskStage,
  isTaskType,
  type PublicStatus,
  type TaskCategory,
  type TaskDiscipline,
  type TaskPriority,
  type TaskStage,
  type TaskType,
} from './stages';

export const MAX_TASK_TITLE = 200;
export const MAX_TASK_DESCRIPTION = 5000;
export const MAX_TASK_CRITERIA = 5000;
export const MAX_TASK_AI_CONTEXT = 10000;
export const MAX_TASK_GITHUB_URL = 300;
export const MAX_TASK_COMMENT = 4000;

export interface TaskPatch {
  title?: string;
  description?: string | null;
  acceptanceCriteria?: string | null;
  aiContext?: string | null;
  githubUrl?: string | null;
  stage?: TaskStage;
  /** Compatibilidad: cambiar el status publico mueve la tarea de columna. */
  status?: PublicStatus;
  priority?: TaskPriority;
  type?: TaskType;
  category?: TaskCategory;
  discipline?: TaskDiscipline | null;
  assignedToId?: string | null;
  /** Epica a la que pertenece; null la saca de la epica. */
  parentId?: number | null;
}

export interface TaskCreateInput {
  title: string;
  description: string | null;
  acceptanceCriteria: string | null;
  aiContext: string | null;
  type: TaskType;
  stage: TaskStage;
  priority: TaskPriority;
  category: TaskCategory;
  discipline: TaskDiscipline | null;
  assignedToId: string | null;
  parentId: number | null;
}

type Text = { ok: true; value: string | null } | { ok: false };

/** undefined = no vino; '' o null = borrar; texto = recortado. */
function optionalText(raw: unknown, max: number): Text | undefined {
  if (raw === undefined) return undefined;
  if (raw === null) return { ok: true, value: null };
  if (typeof raw !== 'string') return { ok: false };
  const value = raw.trim();
  if (value.length > max) return { ok: false };
  return { ok: true, value: value || null };
}

function isGithubUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'github.com';
  } catch {
    return false;
  }
}

function optionalId(
  raw: unknown
): { ok: true; value: string | null } | { ok: false } | undefined {
  if (raw === undefined) return undefined;
  if (raw === null || raw === '') return { ok: true, value: null };
  if (typeof raw !== 'string' || raw.length > 64) return { ok: false };
  return { ok: true, value: raw };
}

export function parseTaskPatch(raw: Record<string, unknown>): TaskPatch | null {
  const patch: TaskPatch = {};

  if (raw.title !== undefined) {
    if (typeof raw.title !== 'string') return null;
    const title = raw.title.trim();
    if (!title || title.length > MAX_TASK_TITLE) return null;
    patch.title = title;
  }

  const texts = [
    ['description', MAX_TASK_DESCRIPTION],
    ['acceptanceCriteria', MAX_TASK_CRITERIA],
    ['aiContext', MAX_TASK_AI_CONTEXT],
    ['githubUrl', MAX_TASK_GITHUB_URL],
  ] as const;
  for (const [field, max] of texts) {
    const parsed = optionalText(raw[field], max);
    if (!parsed) continue;
    if (!parsed.ok) return null;
    patch[field] = parsed.value;
  }
  if (patch.githubUrl && !isGithubUrl(patch.githubUrl)) return null;

  if (raw.stage !== undefined) {
    if (!isTaskStage(raw.stage)) return null;
    patch.stage = raw.stage;
  }
  if (raw.status !== undefined) {
    if (!isPublicStatus(raw.status)) return null;
    patch.status = raw.status;
  }
  if (raw.priority !== undefined) {
    if (!isTaskPriority(raw.priority)) return null;
    patch.priority = raw.priority;
  }
  if (raw.type !== undefined) {
    if (!isTaskType(raw.type)) return null;
    patch.type = raw.type;
  }
  if (raw.category !== undefined) {
    // El selector viejo mandaba '' para "General".
    const category = raw.category || 'GENERAL';
    if (!isTaskCategory(category)) return null;
    patch.category = category;
  }
  if (raw.discipline !== undefined) {
    if (raw.discipline === null || raw.discipline === '') {
      patch.discipline = null;
    } else if (isTaskDiscipline(raw.discipline)) {
      patch.discipline = raw.discipline;
    } else {
      return null;
    }
  }
  const assignee = optionalId(raw.assignedToId);
  if (assignee) {
    if (!assignee.ok) return null;
    patch.assignedToId = assignee.value;
  }

  if (raw.parentId !== undefined) {
    if (raw.parentId === null) patch.parentId = null;
    else if (
      typeof raw.parentId === 'number' &&
      Number.isSafeInteger(raw.parentId) &&
      raw.parentId > 0
    )
      patch.parentId = raw.parentId;
    else return null;
  }

  return Object.keys(patch).length > 0 ? patch : null;
}

export function parseTaskCreate(
  raw: Record<string, unknown>
): TaskCreateInput | null {
  const patch = parseTaskPatch({
    stage: 'BACKLOG',
    priority: 'MEDIUM',
    type: 'task',
    category: 'GENERAL',
    ...raw,
  });
  if (!patch?.title || !patch.stage || !patch.priority || !patch.type)
    return null;
  return {
    title: patch.title,
    description: patch.description ?? null,
    acceptanceCriteria: patch.acceptanceCriteria ?? null,
    aiContext: patch.aiContext ?? null,
    type: patch.type,
    stage: patch.stage,
    priority: patch.priority,
    category: patch.category ?? 'GENERAL',
    discipline: patch.discipline ?? null,
    assignedToId: patch.assignedToId ?? null,
    parentId: patch.parentId ?? null,
  };
}

export function parseTaskComment(
  raw: Record<string, unknown>
): { body: string; internal: boolean } | null {
  if (typeof raw.body !== 'string') return null;
  const body = raw.body.trim();
  if (!body || body.length > MAX_TASK_COMMENT) return null;
  return { body, internal: raw.internal === true };
}
