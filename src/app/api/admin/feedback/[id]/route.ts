import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import { getTeamTask, updateTeamTask } from '@/lib/database';
import { logAction } from '@/lib/access-log';
import { runAfterResponse } from '@/lib/after-response';
import { awardAchievementsAfterResponse } from '@/lib/achievement-store';
import { parseTaskPatch } from '@/lib/team-tasks/task-input';
import { notifyTaskChange } from '@/lib/team-tasks/task-notifications';
import {
  TEAM_TASK_ROLES,
  badRequest,
  parseTaskId,
  readJsonObject,
  taskErrorResponse,
} from '@/lib/team-tasks/task-http';

export const runtime = 'nodejs';

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  try {
    const auth = await requireRole([...TEAM_TASK_ROLES]);
    if (!auth.authorized) return auth.response;
    const id = parseTaskId((await params).id);
    if (!id) return badRequest();
    const task = await getTeamTask(id);
    if (!task) return NextResponse.json({ error: 'notFound' }, { status: 404 });
    return NextResponse.json(task);
  } catch (error) {
    return taskErrorResponse('admin/feedback/[id] GET', error);
  }
}

/** PATCH: mover de columna, asignar, editar detalles. Todo queda en el historial. */
export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const auth = await requireRole([...TEAM_TASK_ROLES]);
    if (!auth.authorized) return auth.response;
    const id = parseTaskId((await params).id);
    const body = await readJsonObject(request);
    const patch = body ? parseTaskPatch(body) : null;
    if (!id || !patch) return badRequest();

    const change = await updateTeamTask(id, patch, auth.userId);
    runAfterResponse(() => notifyTaskChange(change, auth.userId));
    // Logro "Idea hecha realidad" para quien pidio el caso.
    if (
      change.previous.userId &&
      change.previous.status !== 'COMPLETED' &&
      change.task.status === 'COMPLETED'
    ) {
      awardAchievementsAfterResponse(change.previous.userId, ['builtIdeas']);
    }
    logAction('UPDATE', request.nextUrl.pathname, 'PATCH', auth.userId);
    return NextResponse.json(change.task);
  } catch (error) {
    return taskErrorResponse('admin/feedback/[id] PATCH', error);
  }
}
