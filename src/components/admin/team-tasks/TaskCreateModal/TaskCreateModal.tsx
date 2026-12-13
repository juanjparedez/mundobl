'use client';

import { useState } from 'react';
import { Form, Input, Select } from 'antd';
import { PanelModal } from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import {
  BOARD_STAGES,
  TASK_CATEGORIES,
  TASK_DISCIPLINES,
  TASK_PRIORITIES,
  TASK_TYPES,
  type TaskCategory,
  type TaskDiscipline,
  type TaskPriority,
  type TaskStage,
  type TaskType,
} from '@/lib/team-tasks/stages';
import {
  MAX_TASK_AI_CONTEXT,
  MAX_TASK_CRITERIA,
  MAX_TASK_DESCRIPTION,
  MAX_TASK_TITLE,
} from '@/lib/team-tasks/task-input';
import {
  personLabel,
  type TaskDetailData,
  type TeamMember,
} from '@/lib/team-tasks/task-types';
import { useTaskLabels } from '../useTaskLabels';
import './TaskCreateModal.css';

interface CreateValues {
  title: string;
  description?: string;
  acceptanceCriteria?: string;
  aiContext?: string;
  type: TaskType;
  stage: TaskStage;
  priority: TaskPriority;
  category: TaskCategory;
  discipline?: TaskDiscipline;
  assignedToId?: string;
}

export interface TaskCreateModalProps {
  open: boolean;
  members: TeamMember[];
  onClose: () => void;
  onCreated: (task: TaskDetailData) => void;
  /** Si viene, la tarea nueva nace como subtarea de esa epica. */
  parentId?: number;
}

export function TaskCreateModal({
  open,
  members,
  onClose,
  onCreated,
  parentId,
}: TaskCreateModalProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const message = useMessage();
  const [form] = Form.useForm<CreateValues>();
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, parentId: parentId ?? null }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const task = (await res.json()) as TaskDetailData;
      message.success(t('teamTasks.createSuccess'));
      form.resetFields();
      onCreated(task);
    } catch {
      message.error(t('teamTasks.createError'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <PanelModal
      open={open}
      size="lg"
      title={t(parentId ? 'teamTasks.newSubtask' : 'teamTasks.createTitle')}
      onClose={onClose}
      onOk={submit}
      okText={t('teamTasks.createConfirm')}
      cancelText={t('teamTasks.cancel')}
      confirmLoading={saving}
      destroyOnHidden
    >
      <Form<CreateValues>
        form={form}
        layout="vertical"
        initialValues={{
          type: 'task',
          stage: 'BACKLOG',
          priority: 'MEDIUM',
          category: 'GENERAL',
        }}
      >
        <Form.Item
          name="title"
          label={t('teamTasks.fieldTitle')}
          rules={[{ required: true, whitespace: true, max: MAX_TASK_TITLE }]}
        >
          <Input
            maxLength={MAX_TASK_TITLE}
            placeholder={t('teamTasks.fieldTitlePlaceholder')}
          />
        </Form.Item>
        <div className="team-task-form__grid">
          <Form.Item name="type" label={t('teamTasks.fieldType')}>
            <Select
              options={TASK_TYPES.filter(
                (value) => !parentId || value !== 'epic'
              ).map((value) => ({
                value,
                label: labels.type[value],
              }))}
            />
          </Form.Item>
          <Form.Item name="stage" label={t('teamTasks.fieldStage')}>
            <Select
              options={BOARD_STAGES.map((value) => ({
                value,
                label: labels.stage[value],
              }))}
            />
          </Form.Item>
          <Form.Item name="priority" label={t('teamTasks.fieldPriority')}>
            <Select
              options={TASK_PRIORITIES.map((value) => ({
                value,
                label: labels.priority[value],
              }))}
            />
          </Form.Item>
          <Form.Item name="discipline" label={t('teamTasks.fieldDiscipline')}>
            <Select
              allowClear
              placeholder={t('teamTasks.noDiscipline')}
              options={TASK_DISCIPLINES.map((value) => ({
                value,
                label: labels.discipline[value],
              }))}
            />
          </Form.Item>
          <Form.Item name="category" label={t('teamTasks.fieldCategory')}>
            <Select
              options={TASK_CATEGORIES.map((value) => ({
                value,
                label: labels.category[value],
              }))}
            />
          </Form.Item>
          <Form.Item name="assignedToId" label={t('teamTasks.fieldAssignee')}>
            <Select
              allowClear
              placeholder={t('teamTasks.unassigned')}
              options={members.map((member) => ({
                value: member.id,
                label: personLabel(member),
              }))}
            />
          </Form.Item>
        </div>
        <Form.Item
          name="description"
          label={t('teamTasks.fieldDescription')}
          extra={t('teamTasks.fieldDescriptionHint')}
        >
          <Input.TextArea
            autoSize={{ minRows: 3, maxRows: 10 }}
            maxLength={MAX_TASK_DESCRIPTION}
          />
        </Form.Item>
        <Form.Item
          name="acceptanceCriteria"
          label={t('teamTasks.fieldCriteria')}
          extra={t('teamTasks.fieldCriteriaHint')}
        >
          <Input.TextArea
            autoSize={{ minRows: 2, maxRows: 8 }}
            maxLength={MAX_TASK_CRITERIA}
          />
        </Form.Item>
        <Form.Item
          name="aiContext"
          label={t('teamTasks.fieldAiContext')}
          extra={t('teamTasks.fieldAiContextHint')}
        >
          <Input.TextArea
            autoSize={{ minRows: 2, maxRows: 8 }}
            maxLength={MAX_TASK_AI_CONTEXT}
          />
        </Form.Item>
      </Form>
    </PanelModal>
  );
}
