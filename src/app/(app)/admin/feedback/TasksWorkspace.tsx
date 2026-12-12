'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Segmented, Spin } from 'antd';
import {
  AppstoreOutlined,
  PlusOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { AdminPageHero } from '@/components/admin/AdminPageHero/AdminPageHero';
import { TaskBoard } from '@/components/admin/team-tasks/TaskBoard/TaskBoard';
import { TaskTable } from '@/components/admin/team-tasks/TaskTable/TaskTable';
import { TaskCreateModal } from '@/components/admin/team-tasks/TaskCreateModal/TaskCreateModal';
import {
  EMPTY_TASK_FILTERS,
  TaskFilters,
  type TaskFilterValues,
} from '@/components/admin/team-tasks/TaskFilters/TaskFilters';
import { useTaskLabels } from '@/components/admin/team-tasks/useTaskLabels';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import {
  TASK_STAGES,
  statusForStage,
  type TaskStage,
} from '@/lib/team-tasks/stages';
import type { TaskCardData, TeamMember } from '@/lib/team-tasks/task-types';
import { AdminNav } from '../AdminNav';
import '../admin.css';
import './tasks.css';

type View = 'board' | 'table';
type TableStage = 'ACTIVE' | 'ALL' | TaskStage;

const VIEW_STORAGE_KEY = 'mb-admin-tasks-view';
const TABLE_PAGE_SIZE = 50;
const SEARCH_DEBOUNCE_MS = 300;

export interface TasksWorkspaceProps {
  members: TeamMember[];
  currentUserId: string;
}

function filterParams(filters: TaskFilterValues): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value && value !== 'ALL') params.set(key, value);
  }
  return params;
}

export function TasksWorkspace({
  members,
  currentUserId,
}: TasksWorkspaceProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const message = useMessage();
  const router = useRouter();
  const [view, setView] = useState<View>('board');
  const [filters, setFilters] = useState<TaskFilterValues>(EMPTY_TASK_FILTERS);
  const [query, setQuery] = useState<TaskFilterValues>(EMPTY_TASK_FILTERS);
  const [tableStage, setTableStage] = useState<TableStage>('ACTIVE');
  const [page, setPage] = useState(1);
  const [tasks, setTasks] = useState<TaskCardData[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  // La vista elegida se recuerda en este navegador.
  useEffect(() => {
    const saved = window.localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved === 'board' || saved === 'table') setView(saved);
  }, []);
  const changeView = (next: View) => {
    setView(next);
    setPage(1);
    window.localStorage.setItem(VIEW_STORAGE_KEY, next);
  };

  // El buscador espera a que se deje de tipear; el resto filtra al toque.
  useEffect(() => {
    const delay = filters.search === query.search ? 0 : SEARCH_DEBOUNCE_MS;
    const timer = window.setTimeout(() => {
      setQuery(filters);
      setPage(1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [filters, query.search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = filterParams(query);
      if (view === 'board') {
        params.set('view', 'board');
      } else {
        params.set('stage', tableStage);
        params.set('page', String(page));
        params.set('pageSize', String(TABLE_PAGE_SIZE));
      }
      const res = await fetch(`/api/admin/feedback?${params}`);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as {
        tasks: TaskCardData[];
        total?: number;
      };
      setTasks(data.tasks);
      setTotal(data.total ?? data.tasks.length);
    } catch {
      message.error(t('teamTasks.loadError'));
    } finally {
      setLoading(false);
    }
  }, [query, view, tableStage, page, message, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const moveTask = useCallback(
    async (taskId: number, stage: TaskStage) => {
      const before = tasks;
      setTasks((list) =>
        list.map((task) =>
          task.id === taskId
            ? {
                ...task,
                stage,
                status: statusForStage(stage),
                updatedAt: new Date().toISOString(),
              }
            : task
        )
      );
      try {
        const res = await fetch(`/api/admin/feedback/${taskId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stage }),
        });
        if (!res.ok) throw new Error(String(res.status));
        message.success(
          t('teamTasks.moveSuccess', { stage: labels.stage[stage] })
        );
      } catch {
        setTasks(before);
        message.error(t('teamTasks.moveError'));
      }
    },
    [tasks, message, t, labels]
  );

  const stats = useMemo(() => {
    if (view !== 'board') return [];
    const count = (stage: TaskStage) =>
      tasks.filter((task) => task.stage === stage).length;
    return [
      { label: labels.stage.READY, value: count('READY') },
      { label: labels.stage.IN_PROGRESS, value: count('IN_PROGRESS') },
      { label: labels.stage.IN_REVIEW, value: count('IN_REVIEW') },
      {
        label: t('teamTasks.statMine'),
        value: tasks.filter(
          (task) =>
            task.assignedTo?.id === currentUserId && task.stage !== 'DONE'
        ).length,
      },
    ];
  }, [view, tasks, labels, t, currentUserId]);

  return (
    <div className="admin__container">
      <AdminPageHero
        title={t('teamTasks.title')}
        subtitle={t('teamTasks.subtitle')}
        stats={stats}
      />

      <div className="admin__content team-tasks">
        <div className="team-tasks__toolbar">
          <Segmented<View>
            value={view}
            onChange={changeView}
            options={[
              {
                value: 'board',
                label: t('teamTasks.viewBoard'),
                icon: <AppstoreOutlined />,
              },
              {
                value: 'table',
                label: t('teamTasks.viewTable'),
                icon: <UnorderedListOutlined />,
              },
            ]}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setCreating(true)}
          >
            {t('teamTasks.newTask')}
          </Button>
        </div>

        <TaskFilters
          value={filters}
          onChange={setFilters}
          members={members}
          currentUserId={currentUserId}
        />

        {view === 'table' && (
          <Segmented<TableStage>
            className="team-tasks__stage-filter"
            value={tableStage}
            onChange={(value) => {
              setTableStage(value);
              setPage(1);
            }}
            options={[
              { value: 'ACTIVE', label: t('teamTasks.filterActive') },
              ...TASK_STAGES.map((stage) => ({
                value: stage,
                label: labels.stage[stage],
              })),
              { value: 'ALL', label: t('teamTasks.filterAll') },
            ]}
          />
        )}

        {view === 'board' ? (
          loading && tasks.length === 0 ? (
            <div className="team-tasks__loading">
              <Spin />
            </div>
          ) : (
            <TaskBoard tasks={tasks} onMove={moveTask} />
          )
        ) : (
          <TaskTable
            tasks={tasks}
            loading={loading}
            page={page}
            pageSize={TABLE_PAGE_SIZE}
            total={total}
            onPageChange={setPage}
            onMove={moveTask}
          />
        )}
      </div>

      <AdminNav />

      <TaskCreateModal
        open={creating}
        members={members}
        onClose={() => setCreating(false)}
        onCreated={(task) => {
          setCreating(false);
          router.push(`/admin/feedback/${task.id}`);
        }}
      />
    </div>
  );
}
