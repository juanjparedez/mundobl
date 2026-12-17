'use client';

import Link from 'next/link';
import { Avatar, Tooltip } from 'antd';
import {
  ApartmentOutlined,
  BugOutlined,
  BulbOutlined,
  CheckSquareOutlined,
  GithubOutlined,
  LikeOutlined,
  MessageOutlined,
  NodeIndexOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ReactNode } from 'react';
import { Chip } from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import {
  isTaskPriority,
  taskKey,
  type TaskType,
} from '@/lib/team-tasks/stages';
import { personLabel, type TaskCardData } from '@/lib/team-tasks/task-types';
import { labelOf, PRIORITY_TONE, useTaskLabels } from '../useTaskLabels';
import './TaskCard.css';

export const TASK_TYPE_ICONS: Record<TaskType, ReactNode> = {
  bug: <BugOutlined />,
  feature: <PlusOutlined />,
  idea: <BulbOutlined />,
  task: <CheckSquareOutlined />,
  decision: <NodeIndexOutlined />,
  epic: <ApartmentOutlined />,
};

export interface TaskCardProps {
  task: TaskCardData;
  dragging?: boolean;
}

/** Tarjeta del tablero. El click abre la ficha; el arrastre lo maneja el padre. */
export function TaskCard({ task, dragging = false }: TaskCardProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const priority = isTaskPriority(task.priority) ? task.priority : 'MEDIUM';
  const assignee = personLabel(task.assignedTo);

  return (
    <article
      className={`team-task-card${dragging ? ' team-task-card--dragging' : ''}`}
      data-priority={priority}
    >
      <header className="team-task-card__head">
        <span className="team-task-card__key">
          {TASK_TYPE_ICONS[task.type as TaskType] ?? <CheckSquareOutlined />}
          {taskKey(task.id)}
        </span>
        {!task.official && (
          <Chip size="sm" tone="info" outline>
            {t('teamTasks.fromCommunity')}
          </Chip>
        )}
      </header>

      <Link
        href={`/admin/feedback/${task.id}`}
        className="team-task-card__title"
        draggable={false}
      >
        {task.title}
      </Link>

      {task.parent && (
        <span className="team-task-card__parent" title={task.parent.title}>
          {t('teamTasks.partOf', { key: taskKey(task.parent.id) })}
        </span>
      )}

      <div className="team-task-card__chips">
        <Chip size="sm" tone={PRIORITY_TONE[priority]}>
          {labels.priority[priority]}
        </Chip>
        {task.discipline && (
          <Chip size="sm" outline>
            {labelOf(labels.discipline, task.discipline)}
          </Chip>
        )}
        <Chip size="sm" outline>
          {labelOf(labels.type, task.type)}
        </Chip>
      </div>

      <footer className="team-task-card__foot">
        <Tooltip title={assignee || t('teamTasks.unassigned')}>
          <span className="team-task-card__assignee">
            <Avatar
              size={22}
              src={task.assignedTo?.image ?? undefined}
              icon={<UserOutlined />}
            />
            <span className="team-task-card__assignee-name">
              {assignee || t('teamTasks.unassigned')}
            </span>
          </span>
        </Tooltip>
        <span className="team-task-card__counts">
          {task.githubUrl && (
            <GithubOutlined aria-label={t('teamTasks.githubLinked')} />
          )}
          {task._count.subtasks > 0 && (
            <span>
              <ApartmentOutlined /> {task._count.subtasks}
            </span>
          )}
          {task._count.votes > 0 && (
            <span>
              <LikeOutlined /> {task._count.votes}
            </span>
          )}
          {task._count.comments > 0 && (
            <span>
              <MessageOutlined /> {task._count.comments}
            </span>
          )}
        </span>
      </footer>
    </article>
  );
}
