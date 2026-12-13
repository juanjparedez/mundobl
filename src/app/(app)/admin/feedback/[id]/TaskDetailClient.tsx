'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button, Form, Image, Input, Select } from 'antd';
import {
  ArrowLeftOutlined,
  EditOutlined,
  GithubOutlined,
  PlusOutlined,
  SwapOutlined,
} from '@ant-design/icons';
import { Chip, PanelCard, SectionHeader } from '@/components/design-system';
import { AiBriefPanel } from '@/components/admin/team-tasks/AiBriefPanel/AiBriefPanel';
import { TaskActivity } from '@/components/admin/team-tasks/TaskActivity/TaskActivity';
import { TaskComments } from '@/components/admin/team-tasks/TaskComments/TaskComments';
import { TASK_TYPE_ICONS } from '@/components/admin/team-tasks/TaskCard/TaskCard';
import { TaskCreateModal } from '@/components/admin/team-tasks/TaskCreateModal/TaskCreateModal';
import { TaskSubtasks } from '@/components/admin/team-tasks/TaskSubtasks/TaskSubtasks';
import { useFormattedDate } from '@/components/admin/team-tasks/useFormattedDate';
import {
  PRIORITY_TONE,
  STAGE_TONE,
  labelOf,
  useTaskLabels,
} from '@/components/admin/team-tasks/useTaskLabels';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import {
  TASK_CATEGORIES,
  TASK_DISCIPLINES,
  TASK_PRIORITIES,
  TASK_STAGES,
  TASK_TYPES,
  isTaskPriority,
  isTaskStage,
  isTeamOnlyType,
  taskKey,
  type TaskType,
} from '@/lib/team-tasks/stages';
import {
  MAX_TASK_AI_CONTEXT,
  MAX_TASK_CRITERIA,
  MAX_TASK_DESCRIPTION,
  MAX_TASK_GITHUB_URL,
  MAX_TASK_TITLE,
} from '@/lib/team-tasks/task-input';
import {
  personLabel,
  type TaskCommentData,
  type TaskDetailData,
  type TeamMember,
} from '@/lib/team-tasks/task-types';
import { AdminNav } from '../../AdminNav';
import '../../admin.css';
import './task-detail.css';

interface DetailValues {
  title: string;
  description: string;
  acceptanceCriteria: string;
  aiContext: string;
  githubUrl: string;
}

export interface EpicOption {
  id: number;
  title: string;
}

export interface TaskDetailClientProps {
  initialTask: TaskDetailData;
  members: TeamMember[];
  epics: EpicOption[];
}

function TextBlock({ text, empty }: { text: string | null; empty: string }) {
  return text?.trim() ? (
    <p className="team-task-detail__text">{text}</p>
  ) : (
    <p className="team-task-detail__placeholder">{empty}</p>
  );
}

export function TaskDetailClient({
  initialTask,
  members,
  epics,
}: TaskDetailClientProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const message = useMessage();
  const formatDate = useFormattedDate(true);
  const [task, setTask] = useState(initialTask);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [creatingSubtask, setCreatingSubtask] = useState(false);
  const [form] = Form.useForm<DetailValues>();

  const patch = async (body: Record<string, unknown>): Promise<boolean> => {
    try {
      const res = await fetch(`/api/admin/feedback/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const { error } = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        message.error(
          t(
            error === 'invalidParent'
              ? 'teamTasks.parentError'
              : 'teamTasks.saveError'
          )
        );
        return false;
      }
      setTask((await res.json()) as TaskDetailData);
      message.success(t('teamTasks.saveSuccess'));
      return true;
    } catch {
      message.error(t('teamTasks.saveError'));
      return false;
    }
  };

  /** Recarga la ficha (por ejemplo, despues de crear una subtarea). */
  const reload = async () => {
    const res = await fetch(`/api/admin/feedback/${task.id}`);
    if (res.ok) setTask((await res.json()) as TaskDetailData);
  };

  const saveDetails = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;
    setSaving(true);
    const ok = await patch({ ...values });
    setSaving(false);
    if (ok) setEditing(false);
  };

  const addComment = async (body: string, internal: boolean) => {
    try {
      const res = await fetch(`/api/admin/feedback/${task.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body, internal }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const comment = (await res.json()) as TaskCommentData;
      setTask((current) => ({
        ...current,
        comments: [...current.comments, comment],
      }));
      return true;
    } catch {
      message.error(t('teamTasks.commentError'));
      return false;
    }
  };

  const stage = isTaskStage(task.stage) ? task.stage : 'BACKLOG';
  const priority = isTaskPriority(task.priority) ? task.priority : 'MEDIUM';
  const communityReport = !task.official && !isTeamOnlyType(task.type);
  const isEpic = task.type === 'epic';
  const hasSubtasks = task.subtasks.length > 0;
  const handOffTargets = members.filter(
    (member) => member.id !== task.assignedTo?.id
  );
  const epicOptions = epics.filter((epic) => epic.id !== task.id);
  const reporter =
    personLabel(task.user) ||
    t(task.official ? 'teamTasks.teamAuthor' : 'teamTasks.someone');

  return (
    <div className="admin__container">
      <div className="admin__content team-task-detail">
        <Link href="/admin/feedback" className="team-task-detail__back">
          <ArrowLeftOutlined /> {t('teamTasks.backToBoard')}
        </Link>

        <header className="team-task-detail__header">
          <span className="team-task-detail__key">
            {TASK_TYPE_ICONS[task.type as TaskType]} {taskKey(task.id)}
          </span>
          <h1 className="team-task-detail__title">{task.title}</h1>
          {task.parent && (
            <Link
              href={`/admin/feedback/${task.parent.id}`}
              className="team-task-detail__parent"
            >
              {t('teamTasks.partOf', { key: taskKey(task.parent.id) })}:{' '}
              {task.parent.title}
            </Link>
          )}
          <div className="team-task-detail__chips">
            <Chip tone={STAGE_TONE[stage]}>{labels.stage[stage]}</Chip>
            <Chip tone={PRIORITY_TONE[priority]}>
              {labels.priority[priority]}
            </Chip>
            <Chip outline>{labelOf(labels.type, task.type)}</Chip>
            {task.discipline && (
              <Chip outline>{labelOf(labels.discipline, task.discipline)}</Chip>
            )}
            {communityReport && (
              <Chip tone="info" outline>
                {t('teamTasks.fromCommunity')}
              </Chip>
            )}
          </div>
        </header>

        <div className="team-task-detail__layout">
          <div className="team-task-detail__main">
            <PanelCard
              header={
                <SectionHeader
                  title={t('teamTasks.sectionDetails')}
                  actions={
                    !editing && (
                      <Button
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => {
                          form.setFieldsValue({
                            title: task.title,
                            description: task.description ?? '',
                            acceptanceCriteria: task.acceptanceCriteria ?? '',
                            aiContext: task.aiContext ?? '',
                            githubUrl: task.githubUrl ?? '',
                          });
                          setEditing(true);
                        }}
                      >
                        {t('teamTasks.edit')}
                      </Button>
                    )
                  }
                />
              }
            >
              {editing ? (
                <Form<DetailValues> form={form} layout="vertical">
                  <Form.Item
                    name="title"
                    label={t('teamTasks.fieldTitle')}
                    rules={[
                      { required: true, whitespace: true, max: MAX_TASK_TITLE },
                    ]}
                  >
                    <Input maxLength={MAX_TASK_TITLE} />
                  </Form.Item>
                  <Form.Item
                    name="description"
                    label={t('teamTasks.fieldDescription')}
                    extra={t('teamTasks.fieldDescriptionHint')}
                  >
                    <Input.TextArea
                      autoSize={{ minRows: 3, maxRows: 14 }}
                      maxLength={MAX_TASK_DESCRIPTION}
                    />
                  </Form.Item>
                  <Form.Item
                    name="acceptanceCriteria"
                    label={t('teamTasks.fieldCriteria')}
                    extra={t('teamTasks.fieldCriteriaHint')}
                  >
                    <Input.TextArea
                      autoSize={{ minRows: 2, maxRows: 10 }}
                      maxLength={MAX_TASK_CRITERIA}
                    />
                  </Form.Item>
                  <Form.Item
                    name="aiContext"
                    label={t('teamTasks.fieldAiContext')}
                    extra={t('teamTasks.fieldAiContextHint')}
                  >
                    <Input.TextArea
                      autoSize={{ minRows: 2, maxRows: 14 }}
                      maxLength={MAX_TASK_AI_CONTEXT}
                    />
                  </Form.Item>
                  <Form.Item
                    name="githubUrl"
                    label={t('teamTasks.fieldGithub')}
                    extra={t('teamTasks.fieldGithubHint')}
                    rules={[
                      {
                        pattern: /^(https:\/\/github\.com\/\S+)?$/,
                        message: t('teamTasks.fieldGithubInvalid'),
                      },
                    ]}
                  >
                    <Input maxLength={MAX_TASK_GITHUB_URL} />
                  </Form.Item>
                  <div className="team-task-detail__form-actions">
                    <Button onClick={() => setEditing(false)}>
                      {t('teamTasks.cancel')}
                    </Button>
                    <Button
                      type="primary"
                      loading={saving}
                      onClick={saveDetails}
                    >
                      {t('teamTasks.save')}
                    </Button>
                  </div>
                </Form>
              ) : (
                <div className="team-task-detail__sections">
                  <section>
                    <h3>{t('teamTasks.fieldDescription')}</h3>
                    <TextBlock
                      text={task.description}
                      empty={t('teamTasks.emptyDescription')}
                    />
                  </section>
                  <section>
                    <h3>{t('teamTasks.fieldCriteria')}</h3>
                    <TextBlock
                      text={task.acceptanceCriteria}
                      empty={t('teamTasks.emptyCriteria')}
                    />
                  </section>
                  <section>
                    <h3>{t('teamTasks.fieldAiContext')}</h3>
                    <TextBlock
                      text={task.aiContext}
                      empty={t('teamTasks.emptyAiContext')}
                    />
                  </section>
                  {task.githubUrl && (
                    <a
                      href={task.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="team-task-detail__github"
                    >
                      <GithubOutlined /> {task.githubUrl}
                    </a>
                  )}
                </div>
              )}
            </PanelCard>

            {(isEpic || hasSubtasks) && (
              <PanelCard
                header={
                  <SectionHeader
                    title={t('teamTasks.sectionSubtasks')}
                    actions={
                      <Button
                        size="small"
                        icon={<PlusOutlined />}
                        onClick={() => setCreatingSubtask(true)}
                      >
                        {t('teamTasks.newSubtask')}
                      </Button>
                    }
                  />
                }
              >
                <TaskSubtasks subtasks={task.subtasks} />
              </PanelCard>
            )}

            {task.images.length > 0 && (
              <PanelCard
                header={<SectionHeader title={t('teamTasks.sectionImages')} />}
              >
                <Image.PreviewGroup>
                  <div className="team-task-detail__images">
                    {task.images.map((image) => (
                      <Image
                        key={image.id}
                        src={image.url}
                        alt={t('teamTasks.imageAlt', { key: taskKey(task.id) })}
                        width={120}
                        height={120}
                        className="team-task-detail__image"
                      />
                    ))}
                  </div>
                </Image.PreviewGroup>
              </PanelCard>
            )}

            <PanelCard
              header={
                <SectionHeader
                  title={t('teamTasks.sectionConversation')}
                  subtitle={t('teamTasks.sectionConversationHint')}
                />
              }
            >
              <TaskComments
                comments={task.comments}
                hasCommunityReporter={communityReport}
                onSubmit={addComment}
              />
            </PanelCard>

            <PanelCard
              header={<SectionHeader title={t('teamTasks.sectionActivity')} />}
            >
              <TaskActivity activity={task.activity} />
            </PanelCard>
          </div>

          <aside className="team-task-detail__side">
            <PanelCard
              header={<SectionHeader title={t('teamTasks.sectionTracking')} />}
            >
              <div className="team-task-detail__fields">
                <label>
                  <span>{t('teamTasks.fieldStage')}</span>
                  <Select
                    value={stage}
                    onChange={(value) => patch({ stage: value })}
                    options={TASK_STAGES.map((value) => ({
                      value,
                      label: labels.stage[value],
                      title: labels.stageHint[value],
                    }))}
                  />
                </label>
                <label>
                  <span>{t('teamTasks.fieldPriority')}</span>
                  <Select
                    value={priority}
                    onChange={(value) => patch({ priority: value })}
                    options={TASK_PRIORITIES.map((value) => ({
                      value,
                      label: labels.priority[value],
                    }))}
                  />
                </label>
                <label>
                  <span>{t('teamTasks.fieldAssignee')}</span>
                  <Select
                    allowClear
                    placeholder={t('teamTasks.unassigned')}
                    value={task.assignedTo?.id}
                    onChange={(value) => patch({ assignedToId: value ?? null })}
                    options={members.map((member) => ({
                      value: member.id,
                      label: personLabel(member),
                    }))}
                  />
                </label>
                {handOffTargets.length > 0 && (
                  <div className="team-task-detail__handoff">
                    {handOffTargets.map((member) => (
                      <Button
                        key={member.id}
                        size="small"
                        icon={<SwapOutlined />}
                        onClick={() => patch({ assignedToId: member.id })}
                      >
                        {t('teamTasks.handOffTo', {
                          name: personLabel(member),
                        })}
                      </Button>
                    ))}
                  </div>
                )}
                <label>
                  <span>{t('teamTasks.fieldDiscipline')}</span>
                  <Select
                    allowClear
                    placeholder={t('teamTasks.noDiscipline')}
                    value={task.discipline ?? undefined}
                    onChange={(value) => patch({ discipline: value ?? null })}
                    options={TASK_DISCIPLINES.map((value) => ({
                      value,
                      label: labels.discipline[value],
                    }))}
                  />
                </label>
                <label>
                  <span>{t('teamTasks.fieldType')}</span>
                  <Select
                    value={task.type}
                    onChange={(value) => patch({ type: value })}
                    options={TASK_TYPES.map((value) => ({
                      value,
                      label: labels.type[value],
                    }))}
                  />
                </label>
                {!isEpic && (
                  <label>
                    <span>{t('teamTasks.fieldParent')}</span>
                    <Select
                      allowClear
                      placeholder={t('teamTasks.noParent')}
                      value={task.parentId ?? undefined}
                      disabled={hasSubtasks}
                      title={
                        hasSubtasks ? t('teamTasks.parentLocked') : undefined
                      }
                      onChange={(value) => patch({ parentId: value ?? null })}
                      options={epicOptions.map((epic) => ({
                        value: epic.id,
                        label: `${taskKey(epic.id)} · ${epic.title}`,
                      }))}
                    />
                  </label>
                )}
                <label>
                  <span>{t('teamTasks.fieldCategory')}</span>
                  <Select
                    value={task.category ?? 'GENERAL'}
                    onChange={(value) => patch({ category: value })}
                    options={TASK_CATEGORIES.map((value) => ({
                      value,
                      label: labels.category[value],
                    }))}
                  />
                </label>
              </div>
              <dl className="team-task-detail__facts">
                <dt>{t('teamTasks.reportedBy')}</dt>
                <dd>{reporter}</dd>
                <dt>{t('teamTasks.createdAt')}</dt>
                <dd>{formatDate(task.createdAt)}</dd>
                <dt>{t('teamTasks.columnUpdated')}</dt>
                <dd>{formatDate(task.updatedAt)}</dd>
                {task._count.votes > 0 && (
                  <>
                    <dt>{t('teamTasks.votes')}</dt>
                    <dd>{task._count.votes}</dd>
                  </>
                )}
              </dl>
            </PanelCard>

            <PanelCard
              header={<SectionHeader title={t('teamTasks.sectionAi')} />}
            >
              <AiBriefPanel task={task} />
            </PanelCard>
          </aside>
        </div>
      </div>
      <TaskCreateModal
        open={creatingSubtask}
        members={members}
        parentId={task.id}
        onClose={() => setCreatingSubtask(false)}
        onCreated={() => {
          setCreatingSubtask(false);
          void reload();
        }}
      />
      <AdminNav />
    </div>
  );
}
