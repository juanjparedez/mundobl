/**
 * Avisos del tablero del equipo. Nunca frenan la operacion principal: se
 * llaman con after() y cada error se traga.
 *
 * - Reportante de la comunidad: el mismo aviso de siempre cuando cambia el
 *   status publico o el equipo le responde (nunca por notas internas).
 * - Persona asignada: aviso in-app con link a la ficha de la tarea.
 */
import { loadLocaleMessages } from '@/i18n/messages';
import { interpolateMessage } from '../i18n-format';
import {
  notifyFeatureRequestComment,
  notifyFeatureRequestStatus,
  notifyUser,
} from '../notifications';
import { isTeamOnlyType, taskKey } from './stages';
import type { TeamTaskChange } from './task-repository';

export function taskAdminPath(id: number): string {
  return `/admin/feedback/${id}`;
}

async function notifyAssignee(opts: {
  assigneeId: string;
  taskId: number;
  title: string;
  kind: 'assigned' | 'comment';
}) {
  const { teamTasks } = await loadLocaleMessages('es');
  const template =
    opts.kind === 'assigned'
      ? teamTasks.notifyAssignedTitle
      : teamTasks.notifyCommentTitle;
  await notifyUser({
    userId: opts.assigneeId,
    type: 'team_task',
    title: interpolateMessage(template, { key: taskKey(opts.taskId) }),
    body: opts.title.substring(0, 100),
    linkPath: taskAdminPath(opts.taskId),
    // Sin refType: cada movimiento es un aviso nuevo, no se deduplica.
  });
}

export async function notifyTaskChange(
  change: TeamTaskChange,
  actorId: string
): Promise<void> {
  const { task, previous } = change;
  const jobs: Promise<void>[] = [];
  if (
    previous.userId &&
    previous.userId !== actorId &&
    !isTeamOnlyType(task.type) &&
    task.status !== previous.status
  ) {
    jobs.push(
      notifyFeatureRequestStatus({
        userId: previous.userId,
        requestId: task.id,
        requestTitle: task.title,
        status: task.status,
      })
    );
  }
  const assigneeId = task.assignedTo?.id;
  if (
    assigneeId &&
    assigneeId !== previous.assignedToId &&
    assigneeId !== actorId
  ) {
    jobs.push(
      notifyAssignee({
        assigneeId,
        taskId: task.id,
        title: task.title,
        kind: 'assigned',
      })
    );
  }
  await Promise.allSettled(jobs);
}

export async function notifyNewTaskAssignee(
  task: { id: number; title: string; assignedTo: { id: string } | null },
  actorId: string
): Promise<void> {
  const assigneeId = task.assignedTo?.id;
  if (!assigneeId || assigneeId === actorId) return;
  await notifyAssignee({
    assigneeId,
    taskId: task.id,
    title: task.title,
    kind: 'assigned',
  }).catch(() => undefined);
}

export async function notifyTaskComment(opts: {
  task: {
    id: number;
    title: string;
    type: string;
    userId: string | null;
    assignedToId: string | null;
  };
  body: string;
  internal: boolean;
  actorId: string;
}): Promise<void> {
  const { task, actorId } = opts;
  const jobs: Promise<void>[] = [];
  if (
    !opts.internal &&
    task.userId &&
    task.userId !== actorId &&
    !isTeamOnlyType(task.type)
  ) {
    jobs.push(
      notifyFeatureRequestComment({
        userId: task.userId,
        requestId: task.id,
        requestTitle: task.title,
        body: opts.body,
        fromTeam: true,
      })
    );
  }
  if (task.assignedToId && task.assignedToId !== actorId) {
    jobs.push(
      notifyAssignee({
        assigneeId: task.assignedToId,
        taskId: task.id,
        title: task.title,
        kind: 'comment',
      })
    );
  }
  await Promise.allSettled(jobs);
}
