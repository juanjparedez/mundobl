'use client';

import { useState } from 'react';
import { Avatar, Button, Input, Switch } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Chip, EmptyState } from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { MAX_TASK_COMMENT } from '@/lib/team-tasks/task-input';
import { personLabel, type TaskCommentData } from '@/lib/team-tasks/task-types';
import { useFormattedDate } from '../useFormattedDate';
import './TaskComments.css';

export interface TaskCommentsProps {
  comments: TaskCommentData[];
  /** La tarea vino de la comunidad: un comentario publico le llega al autor. */
  hasCommunityReporter: boolean;
  onSubmit: (body: string, internal: boolean) => Promise<boolean>;
}

export function TaskComments({
  comments,
  hasCommunityReporter,
  onSubmit,
}: TaskCommentsProps) {
  const { t } = useLocale();
  const formatDate = useFormattedDate(true);
  const [body, setBody] = useState('');
  // Por defecto, nota interna: responderle a la comunidad es una decision.
  const [internal, setInternal] = useState(true);
  const [sending, setSending] = useState(false);

  const submit = async () => {
    if (!body.trim()) return;
    setSending(true);
    const ok = await onSubmit(body, internal);
    setSending(false);
    if (ok) setBody('');
  };

  return (
    <div className="team-task-comments">
      {comments.length === 0 ? (
        <EmptyState
          variant="soft"
          title={t('teamTasks.commentsEmpty')}
          description={t('teamTasks.commentsEmptyHint')}
        />
      ) : (
        <ol className="team-task-comments__list">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className={`team-task-comments__item${
                comment.internal ? ' team-task-comments__item--internal' : ''
              }`}
            >
              <Avatar
                size={28}
                src={comment.user.image ?? undefined}
                icon={<UserOutlined />}
              />
              <div className="team-task-comments__bubble">
                <div className="team-task-comments__meta">
                  <strong>{personLabel(comment.user)}</strong>
                  <span>{formatDate(comment.createdAt)}</span>
                  {comment.internal && (
                    <Chip size="sm" icon={<LockOutlined />} outline>
                      {t('teamTasks.internalNote')}
                    </Chip>
                  )}
                </div>
                <p className="team-task-comments__body">{comment.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="team-task-comments__composer">
        <Input.TextArea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder={t('teamTasks.commentPlaceholder')}
          autoSize={{ minRows: 2, maxRows: 8 }}
          maxLength={MAX_TASK_COMMENT}
          onPressEnter={(event) => {
            if (event.ctrlKey || event.metaKey) void submit();
          }}
        />
        <div className="team-task-comments__actions">
          <label className="team-task-comments__toggle">
            <Switch size="small" checked={internal} onChange={setInternal} />
            <span>
              {internal
                ? t('teamTasks.commentInternalOn')
                : hasCommunityReporter
                  ? t('teamTasks.commentPublicReporter')
                  : t('teamTasks.commentPublic')}
            </span>
          </label>
          <Button
            type="primary"
            loading={sending}
            disabled={!body.trim()}
            onClick={submit}
          >
            {t('teamTasks.commentSend')}
          </Button>
        </div>
      </div>
    </div>
  );
}
