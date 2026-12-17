'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Button, Empty, Segmented, Spin, Tag, Tooltip } from 'antd';
import {
  CheckOutlined,
  DeleteOutlined,
  BellOutlined,
  ReloadOutlined,
  PlayCircleOutlined,
  ReadOutlined,
  CommentOutlined,
  AppstoreOutlined,
  ExperimentOutlined,
  CalendarOutlined,
  TrophyOutlined,
  SafetyOutlined,
  StopOutlined,
  SettingOutlined,
  TeamOutlined,
  VideoCameraOutlined,
  NotificationOutlined,
} from '@ant-design/icons';
import { useSession, signIn } from 'next-auth/react';
import { PageTitle } from '@/components/common/PageTitle/PageTitle';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import type { SupportedLocale } from '@/i18n/config';
import type { TranslationShape } from '@/i18n/messages';
import {
  notificationReason,
  notificationSeriesId,
} from '@/lib/notification-types';
import './notificaciones.css';

interface NotificationItem {
  id: number;
  type: string;
  title: string;
  body: string | null;
  linkPath: string | null;
  refType: string | null;
  refId: string | null;
  readAt: string | null;
  createdAt: string;
}

type FilterMode = 'all' | 'unread';

type TypeLabelKey = keyof TranslationShape['notifications']['types'];

interface TypeMeta {
  icon: React.ReactNode;
  tone: string;
  label: TypeLabelKey;
}

// Cada tipo con su etiqueta: antes todo lo que no era comentario decia
// "Aviso" y no se entendia de donde salia (ver src/lib/notification-types.ts).
const TYPE_META: Record<string, TypeMeta> = {
  air_day: { icon: <CalendarOutlined />, tone: 'blue', label: 'airDay' },
  season_added: {
    icon: <PlayCircleOutlined />,
    tone: 'blue',
    label: 'seasonAdded',
  },
  episode_available: {
    icon: <VideoCameraOutlined />,
    tone: 'blue',
    label: 'episodeAvailable',
  },
  content_added: {
    icon: <AppstoreOutlined />,
    tone: 'cyan',
    label: 'contentAdded',
  },
  review_published: {
    icon: <ReadOutlined />,
    tone: 'gold',
    label: 'reviewPublished',
  },
  news_published: {
    icon: <NotificationOutlined />,
    tone: 'cyan',
    label: 'newsPublished',
  },
  comment_thread: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'commentThread',
  },
  admin_comment: {
    icon: <SafetyOutlined />,
    tone: 'gold',
    label: 'adminComment',
  },
  admin_suggestion: {
    icon: <SafetyOutlined />,
    tone: 'gold',
    label: 'adminSuggestion',
  },
  support_thread: { icon: <SafetyOutlined />, tone: 'gold', label: 'support' },
  community_report: {
    icon: <SafetyOutlined />,
    tone: 'gold',
    label: 'communityReport',
  },
  support_reply: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'support',
  },
  feature_status: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'yourRequest',
  },
  feature_comment: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'yourRequest',
  },
  feature_votes_milestone: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'yourRequest',
  },
  series_suggestion_status: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'yourSuggestion',
  },
  glossary_suggestion_status: {
    icon: <CommentOutlined />,
    tone: 'purple',
    label: 'yourSuggestion',
  },
  achievement_unlocked: {
    icon: <TrophyOutlined />,
    tone: 'green',
    label: 'achievement',
  },
  team_task: { icon: <TeamOutlined />, tone: 'geekblue', label: 'teamTask' },
  test: { icon: <ExperimentOutlined />, tone: 'default', label: 'test' },
};

const FALLBACK_META: TypeMeta = {
  icon: <BellOutlined />,
  tone: 'default',
  label: 'other',
};

function metaFor(type: string): TypeMeta {
  return TYPE_META[type] ?? FALLBACK_META;
}

/** Ajustes de avisos y la lista de series seguidas viven en esta pestaña. */
const MANAGE_HREF = '/perfil?tab=ajustes';

type BucketKey =
  | 'bucketToday'
  | 'bucketYesterday'
  | 'bucketThisWeek'
  | 'bucketEarlier';

interface DateBucket {
  key: BucketKey;
  items: NotificationItem[];
}

function bucketByDate(items: NotificationItem[]): DateBucket[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const buckets: Record<BucketKey, NotificationItem[]> = {
    bucketToday: [],
    bucketYesterday: [],
    bucketThisWeek: [],
    bucketEarlier: [],
  };
  for (const n of items) {
    const d = new Date(n.createdAt);
    if (d >= today) buckets.bucketToday.push(n);
    else if (d >= yesterday) buckets.bucketYesterday.push(n);
    else if (d >= weekAgo) buckets.bucketThisWeek.push(n);
    else buckets.bucketEarlier.push(n);
  }
  return (Object.keys(buckets) as BucketKey[])
    .filter((key) => buckets[key].length > 0)
    .map((key) => ({ key, items: buckets[key] }));
}

function timeAgo(value: string, locale: SupportedLocale): string {
  const ms = Date.now() - new Date(value).getTime();
  const rtf = new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto',
    style: 'short',
  });
  const min = Math.round(ms / 60_000);
  if (min < 60) return rtf.format(-Math.max(min, 0), 'minute');
  const h = Math.round(min / 60);
  if (h < 24) return rtf.format(-h, 'hour');
  const days = Math.round(h / 24);
  if (days < 7) return rtf.format(-days, 'day');
  const weeks = Math.round(days / 7);
  if (weeks < 5) return rtf.format(-weeks, 'week');
  return new Date(value).toLocaleDateString(locale);
}

const POLL_MS = 90_000;

export function NotificacionesClient() {
  const { t, locale } = useLocale();
  const { status } = useSession();
  const message = useMessage();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [mutedSeries, setMutedSeries] = useState<ReadonlySet<number>>(
    () => new Set()
  );

  const refresh = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch('/api/notifications');
      if (!res.ok) return;
      const data = await res.json();
      setItems(data.items ?? []);
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  // Polling + visibility refresh, mismo patron que la campana.
  useEffect(() => {
    if (status !== 'authenticated') return;
    let interval: number | null = null;
    const startPoll = () => {
      if (interval !== null) return;
      interval = window.setInterval(() => refresh(true), POLL_MS);
    };
    const stopPoll = () => {
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        refresh(true);
        startPoll();
      } else {
        stopPoll();
      }
    };
    refresh(false);
    if (document.visibilityState === 'visible') startPoll();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stopPoll();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [status, refresh]);

  const markAllRead = async () => {
    setBusy(true);
    try {
      await fetch('/api/notifications/mark-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ all: true }),
      });
      setItems((prev) =>
        prev.map((n) =>
          n.readAt ? n : { ...n, readAt: new Date().toISOString() }
        )
      );
    } finally {
      setBusy(false);
    }
  };

  const deleteAll = async () => {
    setBusy(true);
    try {
      await fetch('/api/notifications', { method: 'DELETE' });
      setItems([]);
      message.success(t('notifications.cleared'));
    } finally {
      setBusy(false);
    }
  };

  const deleteOne = async (id: number) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
    await fetch(`/api/notifications/${id}`, { method: 'DELETE' });
  };

  const markOneRead = async (id: number) => {
    setItems((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, readAt: new Date().toISOString() } : n
      )
    );
    await fetch(`/api/notifications/${id}`, { method: 'PATCH' });
  };

  // Deja de seguir los avisos de la serie (la misma campanita de la ficha).
  const muteSeries = async (seriesId: number) => {
    try {
      const res = await fetch(`/api/series/${seriesId}/subscribe`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('unsubscribe');
      setMutedSeries((prev) => new Set(prev).add(seriesId));
      message.success(t('notifications.mutedSeries'));
    } catch {
      message.error(t('notifications.muteFailed'));
    }
  };

  const filtered = useMemo(
    () => (filter === 'unread' ? items.filter((n) => !n.readAt) : items),
    [items, filter]
  );
  const buckets = useMemo(() => bucketByDate(filtered), [filtered]);
  const unreadCount = useMemo(
    () => items.filter((n) => !n.readAt).length,
    [items]
  );

  if (status === 'loading') {
    return (
      <div className="notificaciones-page">
        <Spin />
      </div>
    );
  }

  if (status !== 'authenticated') {
    return (
      <div className="notificaciones-page">
        <PageTitle title={t('notifications.title')} />
        <Empty description={t('notifications.loginRequired')}>
          <Button type="primary" onClick={() => signIn('google')}>
            {t('bottomNav.login')}
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <div className="notificaciones-page">
      <PageTitle
        title={t('notifications.title')}
        subtitle={t('notifications.subtitle')}
      />

      <div className="notificaciones-toolbar">
        <Segmented
          value={filter}
          onChange={(v) => setFilter(v as FilterMode)}
          options={[
            {
              value: 'all',
              label: t('notifications.filterAll', { count: items.length }),
            },
            {
              value: 'unread',
              label: t('notifications.filterUnread', { count: unreadCount }),
            },
          ]}
        />
        <div className="notificaciones-toolbar__actions">
          <Link href={MANAGE_HREF}>
            <Button icon={<SettingOutlined />}>
              {t('notifications.manage')}
            </Button>
          </Link>
          <Tooltip title={t('notifications.refresh')}>
            <Button
              icon={<ReloadOutlined spin={loading} />}
              onClick={() => refresh(false)}
              aria-label={t('notifications.refresh')}
            />
          </Tooltip>
          <Button
            icon={<CheckOutlined />}
            disabled={unreadCount === 0 || busy}
            onClick={markAllRead}
          >
            {t('notifications.markAllRead')}
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            disabled={items.length === 0 || busy}
            onClick={deleteAll}
          >
            {t('notifications.clearAll')}
          </Button>
        </div>
      </div>

      {loading && items.length === 0 ? (
        <div className="notificaciones-page__loading">
          <Spin />
        </div>
      ) : filtered.length === 0 ? (
        <Empty
          image={<BellOutlined className="notificaciones-empty-icon" />}
          description={
            filter === 'unread'
              ? t('notifications.emptyUnread')
              : t('notifications.empty')
          }
        />
      ) : (
        <div className="notificaciones-buckets">
          {buckets.map((bucket) => (
            <section key={bucket.key} className="notificaciones-bucket">
              <h3 className="notificaciones-bucket__title">
                {t(`notifications.${bucket.key}`)}
              </h3>
              <ul className="notificaciones-list">
                {bucket.items.map((n) => {
                  const meta = metaFor(n.type);
                  const reason = notificationReason(n.type);
                  const seriesId = notificationSeriesId(n);
                  const canMute =
                    seriesId !== null && !mutedSeries.has(seriesId);
                  const inner = (
                    <>
                      <span
                        className={`notificaciones-item__icon notificaciones-item__icon--${meta.tone}`}
                        aria-hidden="true"
                      >
                        {meta.icon}
                      </span>
                      <div className="notificaciones-item__main">
                        <div className="notificaciones-item__header">
                          <span className="notificaciones-item__title">
                            {n.title}
                          </span>
                          <Tag
                            className="notificaciones-item__type-tag"
                            color={meta.tone}
                          >
                            {t(`notifications.types.${meta.label}`)}
                          </Tag>
                          {!n.readAt && (
                            <span className="notificaciones-item__dot" />
                          )}
                        </div>
                        {n.body && (
                          <p className="notificaciones-item__body">{n.body}</p>
                        )}
                        <span className="notificaciones-item__reason">
                          {t(`notifications.reasons.${reason}`)}
                        </span>
                        <span className="notificaciones-item__when">
                          {timeAgo(n.createdAt, locale)}
                        </span>
                      </div>
                      <div className="notificaciones-item__actions">
                        {canMute && (
                          <Tooltip title={t('notifications.muteSeries')}>
                            <Button
                              size="small"
                              type="text"
                              icon={<StopOutlined />}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                void muteSeries(seriesId);
                              }}
                              aria-label={t('notifications.muteSeries')}
                            />
                          </Tooltip>
                        )}
                        {!n.readAt && (
                          <Tooltip title={t('notifications.markRead')}>
                            <Button
                              size="small"
                              type="text"
                              icon={<CheckOutlined />}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                markOneRead(n.id);
                              }}
                              aria-label={t('notifications.markRead')}
                            />
                          </Tooltip>
                        )}
                        <Tooltip title={t('notifications.delete')}>
                          <Button
                            size="small"
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              deleteOne(n.id);
                            }}
                            aria-label={t('notifications.delete')}
                          />
                        </Tooltip>
                      </div>
                    </>
                  );
                  const className = `notificaciones-item${
                    n.readAt ? '' : ' notificaciones-item--unread'
                  }`;
                  return (
                    <li key={n.id} className={className}>
                      {n.linkPath ? (
                        <Link
                          href={n.linkPath}
                          className="notificaciones-item__link"
                          onClick={() => !n.readAt && markOneRead(n.id)}
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div className="notificaciones-item__link">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
