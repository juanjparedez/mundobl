'use client';

import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Button } from 'antd';
import { SmileOutlined, DownOutlined, UpOutlined } from '@ant-design/icons';
import { PanelCard, SectionHeader } from '@/components/design-system';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import { useSeriesPageStats } from '@/hooks/useSeriesPageStats';
import { recordSeriesActivity } from '@/lib/activity-beacon';
import {
  SERIES_REACTIONS,
  type SeriesReactionKey,
} from '@/lib/series-reactions';
import {
  getOwnReactions,
  sendReaction,
  setOwnReactions,
  subscribeOwnReactions,
} from '@/lib/series-reactions-client';
import './SeriesReactions.css';

interface SeriesReactionsProps {
  seriesId: number;
}

const NO_REACTIONS: SeriesReactionKey[] = [];

/**
 * Barra de reacciones con emoji de la serie (ficha y /ver). Anda con y sin
 * cuenta: el navegador recuerda las propias y la base suma totales.
 */
export function SeriesReactions({ seriesId }: SeriesReactionsProps) {
  const { t, locale } = useLocale();
  const message = useMessage();
  const optionsId = useId();
  // Las diez acciones siguen disponibles al entrar, como en la barra original.
  const [expanded, setExpanded] = useState(true);
  const pending = useRef(new Set<SeriesReactionKey>());
  const [saving, setSaving] = useState<SeriesReactionKey[]>([]);
  const stats = useSeriesPageStats(seriesId);
  const getOwn = useCallback(() => getOwnReactions(seriesId), [seriesId]);
  const own = useSyncExternalStore(
    subscribeOwnReactions,
    getOwn,
    () => NO_REACTIONS
  );
  // Lo que este navegador sumo o resto desde que cargo la pagina: los totales
  // vienen de una cache de unos minutos y todavia no lo incluyen.
  const [delta, setDelta] = useState<{
    seriesId: number;
    values: Partial<Record<SeriesReactionKey, number>>;
  }>({ seriesId, values: {} });
  const deltas = delta.seriesId === seriesId ? delta.values : {};

  const bump = (key: SeriesReactionKey, by: number) =>
    setDelta((prev) => {
      const values = prev.seriesId === seriesId ? prev.values : {};
      return {
        seriesId,
        values: { ...values, [key]: (values[key] ?? 0) + by },
      };
    });

  const toggle = async (key: SeriesReactionKey) => {
    if (pending.current.has(key)) return;
    pending.current.add(key);
    setSaving((prev) => [...prev, key]);
    const active = !own.includes(key);
    const next = active ? [...own, key] : own.filter((k) => k !== key);
    setOwnReactions(seriesId, next);
    bump(key, active ? 1 : -1);
    // El corazon sigue alimentando los "Me gusta" de las estadisticas.
    if (active && key === 'love') recordSeriesActivity(seriesId, 'like');
    const saved = await sendReaction(seriesId, key, active);
    if (!saved) {
      // No se guardo: vuelve a como estaba.
      const current = getOwnReactions(seriesId).filter((k) => k !== key);
      setOwnReactions(seriesId, active ? current : [...current, key]);
      bump(key, active ? -1 : 1);
      void message.error(t('reactions.saveError'));
    }
    pending.current.delete(key);
    setSaving((prev) => prev.filter((entry) => entry !== key));
  };

  const reactions = SERIES_REACTIONS.map((reaction) => {
    const mine = own.includes(reaction.key);
    const base =
      (stats?.reactions[reaction.key] ?? 0) + (deltas[reaction.key] ?? 0);
    return { ...reaction, mine, count: Math.max(base, mine ? 1 : 0) };
  });
  const summary = reactions.filter(({ count, mine }) => count > 0 || mine);

  return (
    <PanelCard
      className="series-reactions"
      variant="soft"
      header={
        <SectionHeader
          title={t('reactions.groupLabel')}
          icon={<SmileOutlined />}
          size="md"
        />
      }
    >
      <p className="series-reactions__hint">{t('reactions.hint')}</p>
      {!expanded && summary.length > 0 && (
        <div className="series-reactions__summary">
          {summary.map(({ key, emoji, count, mine }) => (
            <span
              key={key}
              className={`series-reactions__badge${mine ? ' series-reactions__badge--mine' : ''}`}
            >
              <span aria-hidden="true">{emoji}</span>
              <span>{t(`reactions.names.${key}`)}</span>
              <strong>{count.toLocaleString(locale)}</strong>
            </span>
          ))}
        </div>
      )}
      {!expanded && summary.length === 0 && (
        <p className="series-reactions__empty">{t('reactions.emptyHint')}</p>
      )}
      <Button
        className="series-reactions__choose"
        icon={expanded ? <UpOutlined /> : <DownOutlined />}
        aria-expanded={expanded}
        aria-controls={optionsId}
        onClick={() => setExpanded((prev) => !prev)}
      >
        {t('reactions.choose')}
      </Button>
      <div id={optionsId} hidden={!expanded}>
        {expanded && (
          <div
            className="series-reactions__options"
            role="group"
            aria-label={t('reactions.groupLabel')}
          >
            {reactions.map(({ key, emoji, mine, count }) => {
              const name = t(`reactions.names.${key}`);
              return (
                <button
                  key={key}
                  type="button"
                  className="series-reactions__option"
                  aria-pressed={mine}
                  aria-label={t(
                    mine ? 'reactions.removeLabel' : 'reactions.addLabel',
                    { name, n: count }
                  )}
                  disabled={saving.includes(key)}
                  onClick={() => void toggle(key)}
                >
                  <span className="series-reactions__emoji" aria-hidden="true">
                    {emoji}
                  </span>
                  <span>{name}</span>
                  {count > 0 && <strong>{count.toLocaleString(locale)}</strong>}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </PanelCard>
  );
}
