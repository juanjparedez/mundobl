'use client';

import { Timeline } from 'antd';
import { useLocale } from '@/lib/providers/LocaleProvider';
import type { TranslationKey } from '@/i18n/messages';
import {
  personLabel,
  type TaskActivityData,
} from '@/lib/team-tasks/task-types';
import { useFormattedDate } from '../useFormattedDate';
import { labelOf, useTaskLabels, type TaskLabels } from '../useTaskLabels';
import './TaskActivity.css';

const ACTION_KEYS: Record<string, TranslationKey> = {
  created: 'teamTasks.activityCreated',
  stage: 'teamTasks.activityStage',
  priority: 'teamTasks.activityPriority',
  assignee: 'teamTasks.activityAssignee',
  discipline: 'teamTasks.activityDiscipline',
  type: 'teamTasks.activityType',
  category: 'teamTasks.activityCategory',
  details: 'teamTasks.activityDetails',
  parent: 'teamTasks.activityParent',
};

const DETAIL_FIELD_KEYS: Record<string, TranslationKey> = {
  title: 'teamTasks.fieldTitle',
  description: 'teamTasks.fieldDescription',
  acceptanceCriteria: 'teamTasks.fieldCriteria',
  aiContext: 'teamTasks.fieldAiContext',
  githubUrl: 'teamTasks.fieldGithub',
};

function valueLabel(
  labels: TaskLabels,
  action: string,
  value: string | null
): string {
  const maps: Record<string, Record<string, string>> = {
    created: labels.stage,
    stage: labels.stage,
    priority: labels.priority,
    discipline: labels.discipline,
    type: labels.type,
    category: labels.category,
  };
  const map = maps[action];
  return map ? labelOf(map, value) : (value ?? '');
}

export function TaskActivity({ activity }: { activity: TaskActivityData[] }) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const formatDate = useFormattedDate(true);
  const none = t('teamTasks.activityNone');

  const items = activity.map((entry) => {
    const key = ACTION_KEYS[entry.action];
    const fields =
      entry.action === 'details'
        ? (entry.toValue ?? '')
            .split(',')
            .map((field) =>
              DETAIL_FIELD_KEYS[field] ? t(DETAIL_FIELD_KEYS[field]) : field
            )
            .join(', ')
        : '';
    const text = key
      ? t(key, {
          who: personLabel(entry.user) || t('teamTasks.someone'),
          from: valueLabel(labels, entry.action, entry.fromValue) || none,
          to: valueLabel(labels, entry.action, entry.toValue) || none,
          fields,
        })
      : entry.action;
    return {
      key: entry.id,
      content: (
        <div className="team-task-activity__entry">
          <span>{text}</span>
          <time dateTime={entry.createdAt}>{formatDate(entry.createdAt)}</time>
        </div>
      ),
    };
  });

  if (items.length === 0) {
    return (
      <p className="team-task-activity__empty">
        {t('teamTasks.activityEmpty')}
      </p>
    );
  }
  return <Timeline className="team-task-activity" items={items} />;
}
