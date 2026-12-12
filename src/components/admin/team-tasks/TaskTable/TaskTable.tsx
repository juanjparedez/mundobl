'use client';

import Link from 'next/link';
import { Select, Space } from 'antd';
import {
  Chip,
  DataTable,
  type DataTableColumn,
} from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useFormattedDate } from '../useFormattedDate';
import {
  TASK_STAGES,
  isTaskPriority,
  taskKey,
  type TaskStage,
  type TaskType,
} from '@/lib/team-tasks/stages';
import { personLabel, type TaskCardData } from '@/lib/team-tasks/task-types';
import { TASK_TYPE_ICONS } from '../TaskCard/TaskCard';
import { labelOf, PRIORITY_TONE, useTaskLabels } from '../useTaskLabels';
import './TaskTable.css';

export interface TaskTableProps {
  tasks: TaskCardData[];
  loading: boolean;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onMove: (taskId: number, stage: TaskStage) => void;
}

/** Vista de lista: lo mismo que el tablero, incluido lo terminado y descartado. */
export function TaskTable({
  tasks,
  loading,
  page,
  pageSize,
  total,
  onPageChange,
  onMove,
}: TaskTableProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const formatDate = useFormattedDate();

  const columns: DataTableColumn<TaskCardData>[] = [
    {
      title: t('teamTasks.columnKey'),
      dataIndex: 'id',
      width: 110,
      mobile: 'meta',
      render: (_: number, task) => (
        <span className="team-task-table__key">
          {TASK_TYPE_ICONS[task.type as TaskType]} {taskKey(task.id)}
        </span>
      ),
    },
    {
      title: t('teamTasks.fieldTitle'),
      dataIndex: 'title',
      mobile: 'title',
      render: (title: string, task) => (
        <Space orientation="vertical" size={2}>
          <Link
            href={`/admin/feedback/${task.id}`}
            className="team-task-table__title"
          >
            {title}
          </Link>
          {!task.official && (
            <Chip size="sm" tone="info" outline>
              {t('teamTasks.fromCommunity')}
            </Chip>
          )}
        </Space>
      ),
    },
    {
      title: t('teamTasks.fieldStage'),
      dataIndex: 'stage',
      width: 170,
      render: (stage: TaskStage, task) => (
        <Select
          size="small"
          className="team-task-table__select"
          value={stage}
          onChange={(next) => onMove(task.id, next)}
          aria-label={t('teamTasks.fieldStage')}
          options={TASK_STAGES.map((value) => ({
            value,
            label: labels.stage[value],
          }))}
        />
      ),
    },
    {
      title: t('teamTasks.fieldPriority'),
      dataIndex: 'priority',
      width: 110,
      mobile: 'meta',
      render: (priority: string) =>
        isTaskPriority(priority) ? (
          <Chip size="sm" tone={PRIORITY_TONE[priority]}>
            {labels.priority[priority]}
          </Chip>
        ) : null,
    },
    {
      title: t('teamTasks.fieldType'),
      dataIndex: 'type',
      width: 110,
      render: (type: string) => labelOf(labels.type, type),
    },
    {
      title: t('teamTasks.fieldDiscipline'),
      dataIndex: 'discipline',
      width: 120,
      render: (discipline: string | null) =>
        labelOf(labels.discipline, discipline) || '—',
    },
    {
      title: t('teamTasks.fieldAssignee'),
      dataIndex: 'assignedTo',
      width: 150,
      render: (_: unknown, task) =>
        personLabel(task.assignedTo) || t('teamTasks.unassigned'),
    },
    {
      title: t('teamTasks.columnUpdated'),
      dataIndex: 'updatedAt',
      width: 120,
      render: (date: string) => formatDate(date),
    },
  ];

  return (
    <DataTable
      columns={columns}
      dataSource={tasks}
      rowKey="id"
      size="small"
      loading={loading}
      pageSize={pageSize}
      page={page}
      total={total}
      onPageChange={(next) => onPageChange(next)}
      empty={t('teamTasks.tableEmpty')}
      scrollX={1100}
    />
  );
}
