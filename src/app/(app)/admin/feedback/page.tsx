import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { requireRole } from '@/lib/auth-helpers';
import { listTeamMembers } from '@/lib/database';
import { TEAM_TASK_ROLES } from '@/lib/team-tasks/task-http';
import { TasksWorkspace } from './TasksWorkspace';

export const metadata: Metadata = {
  title: 'Tareas | Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function AdminTasksPage() {
  const auth = await requireRole([...TEAM_TASK_ROLES]);
  if (!auth.authorized) redirect('/');
  const members = await listTeamMembers();
  return <TasksWorkspace members={members} currentUserId={auth.userId} />;
}
