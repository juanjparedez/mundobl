'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Button, Modal, Select, Switch, Tooltip } from 'antd';
import { CheckCircleFilled } from '@ant-design/icons';
import { signIn, useSession } from 'next-auth/react';
import { PanelCard, SectionHeader } from '@/components/design-system';
import { SpoilerGate } from '@/components/common/SpoilerGate/SpoilerGate';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useMessage } from '@/hooks/useMessage';
import {
  SERIES_FACTS,
  type ResolvedFacts,
  type SeriesFactKey,
} from '@/lib/series-facts';
import type { SeriesFactsView } from '@/lib/series-facts-store';
import './SeriesFacts.css';

interface SeriesFactsProps {
  seriesId: number;
}

interface FactsState extends SeriesFactsView {
  canEdit: boolean;
}

const UNKNOWN = '__unknown';

function parseView(data: unknown): FactsState | null {
  if (!data || typeof data !== 'object') return null;
  const { facts, mine, answers, canEdit } = data as Record<string, unknown>;
  if (!facts || typeof facts !== 'object') return null;
  return {
    facts: facts as ResolvedFacts,
    mine: (mine && typeof mine === 'object' ? mine : {}) as FactsState['mine'],
    answers: (answers && typeof answers === 'object'
      ? answers
      : {}) as FactsState['answers'],
    canEdit: canEdit === true,
  };
}

/**
 * "Datos de la serie": ¿se besan?, ¿escenas intimas?, final... con emoji.
 * Votan las cuentas; se muestra el valor del equipo o el consenso. Con el
 * modo sin spoilers activo, los datos quedan detras del cartel de SpoilerGate.
 */
export function SeriesFacts({ seriesId }: SeriesFactsProps) {
  const { t } = useLocale();
  const message = useMessage();
  const { status } = useSession();
  const fieldId = useId();
  const pendingSave = useRef(false);
  const [state, setState] = useState<{
    seriesId: number;
    view: FactsState;
  } | null>(null);
  const [open, setOpen] = useState(false);
  const [official, setOfficial] = useState(false);
  const [saving, setSaving] = useState<SeriesFactKey | null>(null);

  useEffect(() => {
    if (status === 'loading') return;
    const controller = new AbortController();
    fetch(`/api/series/${seriesId}/facts`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        const view = parseView(data);
        if (view && !controller.signal.aborted) setState({ seriesId, view });
      })
      .catch(() => null);
    return () => controller.abort();
  }, [seriesId, status]);

  const view = state?.seriesId === seriesId ? state.view : null;
  if (!view) return null;

  const valueLabel = (key: SeriesFactKey, value: string) =>
    t(`seriesFacts.values.${key}.${value}` as Parameters<typeof t>[0]);

  const sourceDetail = (key: SeriesFactKey) => {
    const fact = view.facts[key];
    const source =
      fact.source === 'staff'
        ? t('seriesFacts.staffSource')
        : t('seriesFacts.communitySource', { n: fact.votes });
    const answers = view.answers[key] ?? [];
    if (answers.length === 0) return source;
    return (
      <>
        {source}
        <br />
        {t('seriesFacts.communityAnswers')}:{' '}
        {answers
          .map((answer) => `${valueLabel(key, answer.value)} (${answer.count})`)
          .join(' · ')}
      </>
    );
  };

  const save = async (
    key: SeriesFactKey,
    choice: string,
    asOfficial: boolean
  ) => {
    if (pendingSave.current) return;
    pendingSave.current = true;
    setSaving(key);
    try {
      const response = await fetch(`/api/series/${seriesId}/facts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fact: key,
          value: choice === UNKNOWN ? null : choice,
          official: asOfficial && view.canEdit,
        }),
      });
      const next = response.ok ? parseView(await response.json()) : null;
      if (!next) throw new Error('save');
      setState({ seriesId, view: { ...next, canEdit: view.canEdit } });
    } catch {
      void message.error(t('seriesFacts.saveError'));
    } finally {
      pendingSave.current = false;
      setSaving(null);
    }
  };

  const contribute = () => {
    if (status !== 'authenticated') {
      void signIn('google', {
        callbackUrl: window.location.pathname + window.location.search,
      });
      return;
    }
    setOfficial(view.canEdit);
    setOpen(true);
  };

  const hasValues = SERIES_FACTS.some(({ key }) => view.facts[key].value);

  return (
    <PanelCard
      className="series-facts"
      header={
        <SectionHeader
          title={t('seriesFacts.title')}
          subtitle={t('seriesFacts.subtitle')}
          size="sm"
          actions={
            <Button size="small" onClick={contribute}>
              {t('seriesFacts.contribute')}
            </Button>
          }
        />
      }
    >
      <SpoilerGate
        hide={hasValues}
        cacheKey={`series-facts-${seriesId}`}
        reason={t('seriesFacts.spoilerWarning')}
      >
        <ul className="series-facts__list">
          {SERIES_FACTS.map(({ key, emoji }) => {
            const fact = view.facts[key];
            return (
              <li key={key} className="series-facts__item">
                <span className="series-facts__emoji" aria-hidden>
                  {emoji}
                </span>
                <span className="series-facts__label">
                  {t(`seriesFacts.facts.${key}`)}
                </span>
                {fact.value ? (
                  <Tooltip title={sourceDetail(key)}>
                    <span className="series-facts__value" tabIndex={0}>
                      {valueLabel(key, fact.value)}
                      {fact.source === 'staff' && (
                        <CheckCircleFilled
                          className="series-facts__verified"
                          aria-label={t('seriesFacts.staffSource')}
                        />
                      )}
                    </span>
                  </Tooltip>
                ) : (
                  <span className="series-facts__empty">
                    {t('seriesFacts.empty')}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </SpoilerGate>

      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        footer={
          <Button type="primary" onClick={() => setOpen(false)}>
            {t('seriesFacts.done')}
          </Button>
        }
        title={t('seriesFacts.modalTitle')}
        destroyOnHidden
      >
        <p className="series-facts__hint">{t('seriesFacts.modalHint')}</p>
        {view.canEdit && (
          <label className="series-facts__official">
            <Switch
              size="small"
              checked={official}
              disabled={!!saving}
              onChange={setOfficial}
            />
            <span>
              {t('seriesFacts.official')}
              <span className="series-facts__official-hint">
                {t('seriesFacts.officialHint')}
              </span>
            </span>
          </label>
        )}
        <div className="series-facts__form">
          {SERIES_FACTS.map(({ key, emoji, values }) => {
            const current = official
              ? view.facts[key].source === 'staff'
                ? (view.facts[key].value ?? UNKNOWN)
                : UNKNOWN
              : (view.mine[key] ?? UNKNOWN);
            return (
              <div key={key} className="series-facts__field">
                <label
                  htmlFor={`${fieldId}-${key}`}
                  className="series-facts__field-label"
                >
                  <span aria-hidden>{emoji}</span>{' '}
                  {t(`seriesFacts.facts.${key}`)}
                </label>
                <Select
                  id={`${fieldId}-${key}`}
                  value={current}
                  disabled={!!saving}
                  loading={saving === key}
                  onChange={(choice) => void save(key, choice, official)}
                  options={[
                    ...values.map((value) => ({
                      value,
                      label: valueLabel(key, value),
                    })),
                    {
                      value: UNKNOWN,
                      label: t(
                        official
                          ? 'seriesFacts.clearOfficial'
                          : 'seriesFacts.unknown'
                      ),
                    },
                  ]}
                />
              </div>
            );
          })}
        </div>
      </Modal>
    </PanelCard>
  );
}
