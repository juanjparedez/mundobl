import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import {
  createTeamTask,
  listBoardTasks,
  listEpics,
  listTeamTasksPage,
} from '@/lib/database';
import { logAction } from '@/lib/access-log';
import { runAfterResponse } from '@/lib/after-response';
import { parseTaskCreate } from '@/lib/team-tasks/task-input';
import { notifyNewTaskAssignee } from '@/lib/team-tasks/task-notifications';
import {
  TEAM_TASK_ROLES,
  badRequest,
  readJsonObject,
  taskErrorResponse,
} from '@/lib/team-tasks/task-http';
import type { TeamTaskFilters } from '@/lib/team-tasks/task-repository';

export const runtime = 'nodejs';

const MAX_PAGE_SIZE = 100;

function filtersFrom(params: URLSearchParams): TeamTaskFilters {
  return {
    search: params.get('search') ?? undefined,
    assignee: params.get('assignee') ?? undefined,
    discipline: params.get('discipline') ?? undefined,
    type: params.get('type') ?? undefined,
    category: params.get('category') ?? undefined,
    official: params.get('official') ?? undefined,
    stage: params.get('stage') ?? undefined,
  };
}

/** GET ?view=board (tablero) o tabla paginada (default). */
export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole([...TEAM_TASK_ROLES]);
    if (!auth.authorized) return auth.response;

    const params = request.nextUrl.searchParams;
    const filters = filtersFrom(params);
    if (params.get('view') === 'epics') {
      return NextResponse.json({ epics: await listEpics() });
    }
    if (params.get('view') === 'board') {
      return NextResponse.json({ tasks: await listBoardTasks(filters) });
    }

    const page = Math.max(1, Number(params.get('page')) || 1);
    const pageSize = Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, Number(params.get('pageSize')) || 50)
    );
    const result = await listTeamTasksPage(filters, page, pageSize);
    return NextResponse.json({ ...result, page, pageSize });
  } catch (error) {
    return taskErrorResponse('admin/feedback GET', error);
  }
}

/** POST: tarea nueva del equipo (official, con el autor como reportante). */
export async function POST(request: NextRequest) {
  try {
    const auth = await requireRole([...TEAM_TASK_ROLES]);
    if (!auth.authorized) return auth.response;

    const body = await readJsonObject(request);
    const input = body ? parseTaskCreate(body) : null;
    if (!input) return badRequest();

    const task = await createTeamTask(input, auth.userId);
    runAfterResponse(() => notifyNewTaskAssignee(task, auth.userId));
    logAction('CREATE', request.nextUrl.pathname, 'POST', auth.userId);
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return taskErrorResponse('admin/feedback POST', error);
  }
}
