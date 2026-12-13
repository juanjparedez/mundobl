'use client';

import Link from 'next/link';
import { Progress } from 'antd';
import { Chip } from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { isTaskStage, taskKey, type TaskType } from '@/lib/team-tasks/stages';
import { personLabel, type TaskDetailData } from '@/lib/team-tasks/task-types';
import { TASK_TYPE_ICONS } from '../TaskCard/TaskCard';
import { STAGE_TONE, useTaskLabels } from '../useTaskLabels';
import './TaskSubtasks.css';

export interface TaskSubtasksProps {
  subtasks: TaskDetailData['subtasks'];
}

/** Lista de subtareas de una epica, con su avance. */
export function TaskSubtasks({ subtasks }: TaskSubtasksProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();

  if (subtasks.length === 0) {
    return (
      <p className="team-task-subtasks__empty">
        {t('teamTasks.subtasksEmpty')}
      </p>
    );
  }

  const open = subtasks.filter((task) => task.stage !== 'DISCARDED');
  const done = open.filter((task) => task.stage === 'DONE').length;

  return (
    <div className="team-task-subtasks">
      <div className="team-task-subtasks__progress">
        <Progress
          percent={open.length ? Math.round((done / open.length) * 100) : 0}
          showInfo={false}
          size="small"
        />
        <span>
          {t('teamTasks.subtaskProgress', { done, total: open.length })}
        </span>
      </div>
      <ul className="team-task-subtasks__list">
        {subtasks.map((task) => {
          const stage = isTaskStage(task.stage) ? task.stage : 'BACKLOG';
          return (
            <li key={task.id} className="team-task-subtasks__item">
              <span className="team-task-subtasks__key">
                {TASK_TYPE_ICONS[task.type as TaskType]} {taskKey(task.id)}
              </span>
              <Link
                href={`/admin/feedback/${task.id}`}
                className="team-task-subtasks__title"
              >
                {task.title}
              </Link>
              <span className="team-task-subtasks__assignee">
                {personLabel(task.assignedTo) || t('teamTasks.unassigned')}
              </span>
              <Chip size="sm" tone={STAGE_TONE[stage]}>
                {labels.stage[stage]}
              </Chip>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
