'use client';

import { Button, Space } from 'antd';
import { BranchesOutlined, RobotOutlined } from '@ant-design/icons';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import { buildAiBrief } from '@/lib/team-tasks/ai-brief';
import { taskBranchName } from '@/lib/team-tasks/stages';
import { personLabel, type TaskDetailData } from '@/lib/team-tasks/task-types';
import './AiBriefPanel.css';

/** Copia el brief para la IA y el nombre de rama sugerido. */
export function AiBriefPanel({ task }: { task: TaskDetailData }) {
  const { t } = useLocale();
  const message = useMessage();

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      message.success(success);
    } catch {
      message.error(t('teamTasks.copyError'));
    }
  };

  const brief = () =>
    buildAiBrief({
      id: task.id,
      title: task.title,
      type: task.type,
      stage: task.stage,
      priority: task.priority,
      category: task.category,
      discipline: task.discipline,
      description: task.description,
      acceptanceCriteria: task.acceptanceCriteria,
      aiContext: task.aiContext,
      githubUrl: task.githubUrl,
      imageUrls: task.images.map((image) => image.url),
      comments: task.comments.map((comment) => ({
        author: personLabel(comment.user),
        body: comment.body,
        internal: comment.internal,
        createdAt: comment.createdAt,
      })),
    });

  return (
    <div className="team-task-ai">
      <p className="team-task-ai__hint">{t('teamTasks.aiBriefHint')}</p>
      <Space orientation="vertical" className="team-task-ai__actions">
        <Button
          block
          type="primary"
          icon={<RobotOutlined />}
          onClick={() => copy(brief(), t('teamTasks.aiBriefCopied'))}
        >
          {t('teamTasks.aiBriefCopy')}
        </Button>
        <Button
          block
          icon={<BranchesOutlined />}
          onClick={() =>
            copy(
              taskBranchName(task.id, task.title),
              t('teamTasks.branchCopied')
            )
          }
        >
          {t('teamTasks.branchCopy')}
        </Button>
      </Space>
    </div>
  );
}
