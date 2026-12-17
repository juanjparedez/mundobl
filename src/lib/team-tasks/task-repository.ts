/**
 * Datos del tablero interno de tareas. Se expone desde src/lib/database.ts
 * (createTeamTaskRepository(prisma)); los avisos los manda
 * task-notifications.ts para no mezclar escritura y notificaciones.
 */
import type { Prisma } from '@prisma/client';
import type { AppPrismaClient } from '../prisma-client';
import {
  BOARD_STAGES,
  TASK_STAGES,
  stageForStatus,
  statusForStage,
  taskKey,
  type PublicStatus,
  type TaskStage,
} from './stages';
import type { TaskCreateInput, TaskPatch } from './task-input';

/** DONE queda en el tablero este tiempo; despues se ve en la tabla. */
export const BOARD_DONE_WINDOW_DAYS = 30;
/** Tope de tarjetas: un tablero con mas que esto ya no se lee. */
export const BOARD_MAX_TASKS = 400;

const PERSON_SELECT = {
  id: true,
  name: true,
  nickname: true,
  email: true,
  image: true,
} as const;

const TASK_CARD_SELECT = {
  id: true,
  title: true,
  type: true,
  category: true,
  stage: true,
  status: true,
  priority: true,
  official: true,
  discipline: true,
  githubUrl: true,
  parentId: true,
  createdAt: true,
  updatedAt: true,
  user: { select: PERSON_SELECT },
  assignedTo: { select: PERSON_SELECT },
  parent: { select: { id: true, title: true } },
  _count: {
    select: { comments: true, images: true, votes: true, subtasks: true },
  },
} as const satisfies Prisma.FeatureRequestSelect;

const TASK_DETAIL_SELECT = {
  ...TASK_CARD_SELECT,
  description: true,
  acceptanceCriteria: true,
  aiContext: true,
  images: { select: { id: true, url: true }, orderBy: { id: 'asc' } },
  subtasks: {
    orderBy: { id: 'asc' },
    select: {
      id: true,
      title: true,
      type: true,
      stage: true,
      priority: true,
      assignedTo: { select: PERSON_SELECT },
    },
  },
  comments: {
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      body: true,
      internal: true,
      createdAt: true,
      user: { select: PERSON_SELECT },
    },
  },
  activity: {
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      action: true,
      fromValue: true,
      toValue: true,
      createdAt: true,
      user: { select: PERSON_SELECT },
    },
  },
} as const satisfies Prisma.FeatureRequestSelect;

export type TeamTaskCard = Prisma.FeatureRequestGetPayload<{
  select: typeof TASK_CARD_SELECT;
}>;
export type TeamTaskDetail = Prisma.FeatureRequestGetPayload<{
  select: typeof TASK_DETAIL_SELECT;
}>;

export interface TeamTaskFilters {
  search?: string;
  /** ALL | UNASSIGNED | <userId> */
  assignee?: string;
  discipline?: string;
  type?: string;
  category?: string;
  /** 'true' = del equipo, 'false' = de la comunidad */
  official?: string;
  /** Solo tabla: ACTIVE | ALL | <TaskStage> */
  stage?: string;
}

export interface TeamTaskPage {
  tasks: TeamTaskCard[];
  total: number;
}

export interface TeamTaskChange {
  task: TeamTaskDetail;
  previous: {
    status: PublicStatus;
    assignedToId: string | null;
    userId: string | null;
    title: string;
    type: string;
  };
}

function filterWhere(
  filters: TeamTaskFilters
): Prisma.FeatureRequestWhereInput[] {
  const and: Prisma.FeatureRequestWhereInput[] = [];
  const search = filters.search?.trim();
  if (search) {
    and.push({
      OR: [
        { title: { contains: search } },
        { description: { contains: search } },
      ],
    });
  }
  if (filters.assignee === 'UNASSIGNED') and.push({ assignedToId: null });
  else if (filters.assignee && filters.assignee !== 'ALL')
    and.push({ assignedToId: filters.assignee });
  if (filters.discipline && filters.discipline !== 'ALL')
    and.push({ discipline: filters.discipline });
  if (filters.type && filters.type !== 'ALL') and.push({ type: filters.type });
  if (filters.category && filters.category !== 'ALL')
    and.push({ category: filters.category });
  if (filters.official === 'true') and.push({ official: true });
  else if (filters.official === 'false') and.push({ official: false });
  return and;
}

function personName(
  person: { name: string | null; email: string | null } | null
): string | null {
  return person ? (person.name ?? person.email) : null;
}

export function createTeamTaskRepository(db: AppPrismaClient) {
  async function getTeamTask(id: number): Promise<TeamTaskDetail | null> {
    return db.featureRequest.findUnique({
      where: { id },
      select: TASK_DETAIL_SELECT,
    });
  }

  /** Tablero: todo lo abierto + lo terminado en los ultimos 30 dias. */
  async function listBoardTasks(
    filters: TeamTaskFilters
  ): Promise<TeamTaskCard[]> {
    const doneSince = new Date(
      Date.now() - BOARD_DONE_WINDOW_DAYS * 24 * 60 * 60 * 1000
    );
    const openStages = BOARD_STAGES.filter((stage) => stage !== 'DONE');
    return db.featureRequest.findMany({
      where: {
        AND: [
          {
            OR: [
              { stage: { in: [...openStages] } },
              { stage: 'DONE', updatedAt: { gte: doneSince } },
            ],
          },
          ...filterWhere(filters),
        ],
      },
      orderBy: [{ updatedAt: 'desc' }],
      take: BOARD_MAX_TASKS,
      select: TASK_CARD_SELECT,
    });
  }

  async function listTeamTasksPage(
    filters: TeamTaskFilters,
    page: number,
    pageSize: number
  ): Promise<TeamTaskPage> {
    const and = filterWhere(filters);
    const stage = filters.stage ?? 'ACTIVE';
    if (stage === 'ACTIVE') {
      and.push({ stage: { notIn: ['DONE', 'DISCARDED'] } });
    } else if ((TASK_STAGES as readonly string[]).includes(stage)) {
      and.push({ stage: stage as TaskStage });
    }
    const where: Prisma.FeatureRequestWhereInput = { AND: and };
    const [tasks, total] = await Promise.all([
      db.featureRequest.findMany({
        where,
        orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: TASK_CARD_SELECT,
      }),
      db.featureRequest.count({ where }),
    ]);
    return { tasks, total };
  }

  /** Quien puede tomar tareas: los ADMIN (los unicos que ven el tablero). */
  async function listTeamMembers() {
    return db.user.findMany({
      where: { role: 'ADMIN', banned: false },
      select: { id: true, name: true, email: true, image: true },
      orderBy: { name: 'asc' },
    });
  }

  /** Epicas abiertas, para elegir a cual pertenece una tarea. */
  async function listEpics() {
    return db.featureRequest.findMany({
      where: { type: 'epic', parentId: null, stage: { not: 'DISCARDED' } },
      select: { id: true, title: true },
      orderBy: { id: 'desc' },
    });
  }

  /**
   * Un solo nivel: solo se cuelga de una epica, la epica no puede ser subtarea de otra, una tarea con
   * subtareas no puede colgar de otra, y nada cuelga de si mismo.
   */
  async function assertValidParent(taskId: number | null, parentId: number) {
    if (taskId === parentId) throw new TeamTaskError(400, 'invalidParent');
    const parent = await db.featureRequest.findUnique({
      where: { id: parentId },
      select: { parentId: true, type: true },
    });
    if (!parent || parent.type !== 'epic' || parent.parentId !== null)
      throw new TeamTaskError(400, 'invalidParent');
    if (taskId !== null) {
      const children = await db.featureRequest.count({
        where: { parentId: taskId },
      });
      if (children > 0) throw new TeamTaskError(400, 'invalidParent');
    }
  }

  async function isTeamMember(userId: string): Promise<boolean> {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { role: true, banned: true },
    });
    return !!user && !user.banned && user.role === 'ADMIN';
  }

  async function createTeamTask(
    input: TaskCreateInput,
    actorId: string
  ): Promise<TeamTaskDetail> {
    if (input.assignedToId && !(await isTeamMember(input.assignedToId)))
      throw new TeamTaskError(400, 'invalidAssignee');
    if (input.parentId) await assertValidParent(null, input.parentId);
    const created = await db.featureRequest.create({
      data: {
        ...input,
        status: statusForStage(input.stage),
        official: true,
        userId: actorId,
      },
      select: { id: true },
    });
    await db.featureRequestActivity.create({
      data: {
        featureRequestId: created.id,
        userId: actorId,
        action: 'created',
        toValue: input.stage,
      },
    });
    const task = await getTeamTask(created.id);
    if (!task) throw new TeamTaskError(404, 'notFound');
    return task;
  }

  async function updateTeamTask(
    id: number,
    patch: TaskPatch,
    actorId: string
  ): Promise<TeamTaskChange> {
    const current = await db.featureRequest.findUnique({
      where: { id },
      select: {
        title: true,
        description: true,
        acceptanceCriteria: true,
        aiContext: true,
        githubUrl: true,
        type: true,
        category: true,
        stage: true,
        status: true,
        priority: true,
        discipline: true,
        userId: true,
        assignedToId: true,
        parentId: true,
        assignedTo: { select: { name: true, email: true } },
      },
    });
    if (!current) throw new TeamTaskError(404, 'notFound');
    if (patch.parentId) await assertValidParent(id, patch.parentId);

    const { status, assignedToId, ...rest } = patch;
    const stage =
      patch.stage ??
      (status ? stageForStatus(status, current.stage) : undefined);

    let assignee: { name: string | null; email: string | null } | null = null;
    if (assignedToId !== undefined && assignedToId !== null) {
      if (!(await isTeamMember(assignedToId)))
        throw new TeamTaskError(400, 'invalidAssignee');
      assignee = await db.user.findUnique({
        where: { id: assignedToId },
        select: { name: true, email: true },
      });
    }

    const data: Prisma.FeatureRequestUncheckedUpdateInput = { ...rest };
    if (stage) {
      data.stage = stage;
      data.status = statusForStage(stage);
    }
    if (assignedToId !== undefined) data.assignedToId = assignedToId;

    const activity: Prisma.FeatureRequestActivityCreateManyInput[] = [];
    const log = (action: string, from: string | null, to: string | null) => {
      if (from !== to)
        activity.push({
          featureRequestId: id,
          userId: actorId,
          action,
          fromValue: from,
          toValue: to,
        });
    };
    if (stage) log('stage', current.stage, stage);
    if (patch.priority) log('priority', current.priority, patch.priority);
    if (patch.type) log('type', current.type, patch.type);
    if (patch.category) log('category', current.category, patch.category);
    if (patch.discipline !== undefined)
      log('discipline', current.discipline, patch.discipline);
    if (patch.parentId !== undefined)
      log(
        'parent',
        current.parentId ? taskKey(current.parentId) : null,
        patch.parentId ? taskKey(patch.parentId) : null
      );
    if (assignedToId !== undefined && assignedToId !== current.assignedToId)
      log('assignee', personName(current.assignedTo), personName(assignee));
    const details = (
      [
        'title',
        'description',
        'acceptanceCriteria',
        'aiContext',
        'githubUrl',
      ] as const
    ).filter(
      // El formulario manda todos los campos: solo cuenta lo que cambio.
      (field) => patch[field] !== undefined && patch[field] !== current[field]
    );
    if (details.length > 0) log('details', null, details.join(','));

    await db.featureRequest.update({ where: { id }, data });
    if (activity.length > 0)
      await db.featureRequestActivity.createMany({ data: activity });

    const task = await getTeamTask(id);
    if (!task) throw new TeamTaskError(404, 'notFound');
    return {
      task,
      previous: {
        status: current.status,
        assignedToId: current.assignedToId,
        userId: current.userId,
        title: current.title,
        type: current.type,
      },
    };
  }

  async function addTeamTaskComment(
    id: number,
    comment: { body: string; internal: boolean },
    actorId: string
  ) {
    const task = await db.featureRequest.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        type: true,
        userId: true,
        assignedToId: true,
      },
    });
    if (!task) throw new TeamTaskError(404, 'notFound');
    const created = await db.featureRequestComment.create({
      data: { ...comment, featureRequestId: id, userId: actorId },
      select: {
        id: true,
        body: true,
        internal: true,
        createdAt: true,
        user: { select: PERSON_SELECT },
      },
    });
    // Comentar tambien cuenta como movimiento: la tarjeta sube en el tablero.
    await db.featureRequest.update({
      where: { id },
      data: { updatedAt: new Date() },
    });
    return { comment: created, task };
  }

  return {
    getTeamTask,
    listBoardTasks,
    listTeamTasksPage,
    listTeamMembers,
    listEpics,
    createTeamTask,
    updateTeamTask,
    addTeamTaskComment,
  };
}

export type TeamTaskErrorCode =
  | 'notFound'
  | 'invalidAssignee'
  | 'invalidParent';

export class TeamTaskError extends Error {
  constructor(
    readonly status: number,
    readonly code: TeamTaskErrorCode
  ) {
    super(code);
  }
}
