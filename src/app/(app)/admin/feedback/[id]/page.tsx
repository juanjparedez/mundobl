import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { requireRole } from '@/lib/auth-helpers';
import { getTeamTask, listEpics, listTeamMembers } from '@/lib/database';
import { taskKey } from '@/lib/team-tasks/stages';
import { TEAM_TASK_ROLES, parseTaskId } from '@/lib/team-tasks/task-http';
import { toJson } from '@/lib/team-tasks/task-types';
import { TaskDetailClient } from './TaskDetailClient';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const id = parseTaskId((await params).id);
  return {
    title: id ? `${taskKey(id)} | Admin` : 'Admin',
    robots: { index: false, follow: false },
  };
}

export default async function AdminTaskPage({ params }: Params) {
  const auth = await requireRole([...TEAM_TASK_ROLES]);
  if (!auth.authorized) redirect('/');
  const id = parseTaskId((await params).id);
  if (!id) notFound();
  const [task, members, epics] = await Promise.all([
    getTeamTask(id),
    listTeamMembers(),
    listEpics(),
  ]);
  if (!task) notFound();
  return (
    <TaskDetailClient
      initialTask={toJson(task)}
      members={members}
      epics={epics}
    />
  );
}
