'use client';

import { Input, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useLocale } from '@/lib/providers/LocaleProvider';
import {
  TASK_CATEGORIES,
  TASK_DISCIPLINES,
  TASK_TYPES,
} from '@/lib/team-tasks/stages';
import { personLabel, type TeamMember } from '@/lib/team-tasks/task-types';
import { useTaskLabels } from '../useTaskLabels';
import './TaskFilters.css';

export interface TaskFilterValues {
  search: string;
  assignee: string;
  discipline: string;
  type: string;
  category: string;
  official: string;
}

export const EMPTY_TASK_FILTERS: TaskFilterValues = {
  search: '',
  assignee: 'ALL',
  discipline: 'ALL',
  type: 'ALL',
  category: 'ALL',
  official: 'ALL',
};

export interface TaskFiltersProps {
  value: TaskFilterValues;
  onChange: (next: TaskFilterValues) => void;
  members: TeamMember[];
  currentUserId: string;
}

export function TaskFilters({
  value,
  onChange,
  members,
  currentUserId,
}: TaskFiltersProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const set = (patch: Partial<TaskFilterValues>) =>
    onChange({ ...value, ...patch });

  return (
    <div className="team-task-filters">
      <Input
        className="team-task-filters__search"
        prefix={<SearchOutlined />}
        placeholder={t('teamTasks.searchPlaceholder')}
        allowClear
        value={value.search}
        onChange={(event) => set({ search: event.target.value })}
      />
      <Select
        className="team-task-filters__select"
        value={value.assignee}
        onChange={(assignee) => set({ assignee })}
        aria-label={t('teamTasks.fieldAssignee')}
        options={[
          { value: 'ALL', label: t('teamTasks.filterAnyone') },
          { value: currentUserId, label: t('teamTasks.filterMine') },
          { value: 'UNASSIGNED', label: t('teamTasks.unassigned') },
          ...members
            .filter((member) => member.id !== currentUserId)
            .map((member) => ({
              value: member.id,
              label: personLabel(member),
            })),
        ]}
      />
      <Select
        className="team-task-filters__select"
        value={value.discipline}
        onChange={(discipline) => set({ discipline })}
        aria-label={t('teamTasks.fieldDiscipline')}
        options={[
          { value: 'ALL', label: t('teamTasks.filterAllDisciplines') },
          ...TASK_DISCIPLINES.map((item) => ({
            value: item,
            label: labels.discipline[item],
          })),
        ]}
      />
      <Select
        className="team-task-filters__select"
        value={value.type}
        onChange={(type) => set({ type })}
        aria-label={t('teamTasks.fieldType')}
        options={[
          { value: 'ALL', label: t('teamTasks.filterAllTypes') },
          ...TASK_TYPES.map((item) => ({
            value: item,
            label: labels.type[item],
          })),
        ]}
      />
      <Select
        className="team-task-filters__select"
        value={value.category}
        onChange={(category) => set({ category })}
        aria-label={t('teamTasks.fieldCategory')}
        options={[
          { value: 'ALL', label: t('teamTasks.filterAllCategories') },
          ...TASK_CATEGORIES.map((item) => ({
            value: item,
            label: labels.category[item],
          })),
        ]}
      />
      <Select
        className="team-task-filters__select"
        value={value.official}
        onChange={(official) => set({ official })}
        aria-label={t('teamTasks.filterOrigin')}
        options={[
          { value: 'ALL', label: t('teamTasks.filterAllOrigins') },
          { value: 'true', label: t('teamTasks.fromTeam') },
          { value: 'false', label: t('teamTasks.fromCommunity') },
        ]}
      />
    </div>
  );
}
