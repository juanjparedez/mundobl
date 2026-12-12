import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import { addTeamTaskComment } from '@/lib/database';
import { runAfterResponse } from '@/lib/after-response';
import { parseTaskComment } from '@/lib/team-tasks/task-input';
import { notifyTaskComment } from '@/lib/team-tasks/task-notifications';
import {
  TEAM_TASK_ROLES,
  badRequest,
  parseTaskId,
  readJsonObject,
  taskErrorResponse,
} from '@/lib/team-tasks/task-http';

export const runtime = 'nodejs';

/** POST: comentario del equipo. `internal: true` = solo lo ve el equipo. */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireRole([...TEAM_TASK_ROLES]);
    if (!auth.authorized) return auth.response;
    const id = parseTaskId((await params).id);
    const body = await readJsonObject(request);
    const input = body ? parseTaskComment(body) : null;
    if (!id || !input) return badRequest();

    const { comment, task } = await addTeamTaskComment(id, input, auth.userId);
    runAfterResponse(() =>
      notifyTaskComment({
        task,
        body: input.body,
        internal: input.internal,
        actorId: auth.userId,
      })
    );
    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    return taskErrorResponse('admin/feedback/[id]/comments POST', error);
  }
}
