'use client';

import { useEffect, useState } from 'react';
import {
  ColorPicker,
  Drawer,
  Segmented,
  Select,
  Button,
  Switch,
  Popconfirm,
  Tabs,
  Grid,
} from 'antd';
import type { Color } from 'antd/es/color-picker';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/lib/providers/ThemeProvider';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { useSpoilerFree } from '@/lib/providers/SpoilerFreeProvider';
import { useMessage } from '@/hooks/useMessage';
import { LOCALE_LABELS, SUPPORTED_LOCALES } from '@/i18n/config';
import { ACCENT_PRESETS, getSkinSwatches } from '@/lib/theme.config';
import { resetServiceWorker } from '@/lib/reset-recovery';
import {
  DEFAULT_START_PAGE,
  START_PAGE_CHANGED_EVENT,
  getStartPagePreference,
  setStartPagePreference,
  type StartPageOption,
} from '@/lib/start-page-preference';
import type { TranslationKey } from '@/i18n/messages';
import { NotificationsSettings } from '../NotificationsSettings/NotificationsSettings';
import { SettingsPreview } from './SettingsPreview/SettingsPreview';
import type {
  AccentPresetKey,
  ToneKey,
  FontKey,
  ScaleKey,
  DensityKey,
  MotionKey,
  SkinKey,
  ShapeKey,
} from '@/types/theme.types';
import './SettingsPanel.css';

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

/** Orden de la galeria de skins. Los textos salen de i18n; aca solo vive
 *  la key de la skin y sus dos claves de traduccion. */
const SKIN_ORDER: {
  key: SkinKey;
  nameKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    key: 'default',
    nameKey: 'settings.skinDefault',
    descKey: 'settings.skinDefaultDesc',
  },
  {
    key: 'premium',
    nameKey: 'settings.skinPremium',
    descKey: 'settings.skinPremiumDesc',
  },
  {
    key: 'sakura',
    nameKey: 'settings.skinSakura',
    descKey: 'settings.skinSakuraDesc',
  },
  {
    key: 'midnight',
    nameKey: 'settings.skinMidnight',
    descKey: 'settings.skinMidnightDesc',
  },
  {
    key: 'journal',
    nameKey: 'settings.skinJournal',
    descKey: 'settings.skinJournalDesc',
  },
  {
    key: 'neon',
    nameKey: 'settings.skinNeon',
    descKey: 'settings.skinNeonDesc',
  },
];

/** Opciones de "Forma"; el radio de cada una vive en styles/shape.css. */
const SHAPE_ORDER: { key: ShapeKey; labelKey: TranslationKey }[] = [
  { key: 'round', labelKey: 'settings.shapeRound' },
  { key: 'soft', labelKey: 'settings.shapeSoft' },
  { key: 'square', labelKey: 'settings.shapeSquare' },
];

export function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const router = useRouter();
  const {
    theme,
    setTheme,
    accent,
    setAccent,
    customAccent,
    setCustomAccent,
    tone,
    setTone,
    font,
    setFont,
    scale,
    setScale,
    density,
    setDensity,
    motion,
    setMotion,
    saver,
    setSaver,
    skin,
    setSkin,
    shape,
    setShape,
    resetPreferences,
  } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const { enabled: spoilerFree, setEnabled: setSpoilerFree } = useSpoilerFree();
  const message = useMessage();
  const [clearing, setClearing] = useState(false);
  const [resettingSw, setResettingSw] = useState(false);
  const [defaultCommentPrivate, setDefaultCommentPrivate] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('comment-default-private') === 'true';
  });
  const [startPage, setStartPage] = useState<StartPageOption>(() =>
    getStartPagePreference()
  );

  useEffect(() => {
    const syncStartPage = () => setStartPage(getStartPagePreference());
    window.addEventListener(START_PAGE_CHANGED_EVENT, syncStartPage);
    return () =>
      window.removeEventListener(START_PAGE_CHANGED_EVENT, syncStartPage);
  }, []);

  const handleClearCaches = async () => {
    setClearing(true);
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update()));
      }
      message.success(t('settings.clearCachesSuccess'));
    } finally {
      setClearing(false);
    }
  };

  const handleResetServiceWorker = async () => {
    setResettingSw(true);
    await resetServiceWorker();
  };

  const handleSignOutEverywhere = async () => {
    await signOut({ callbackUrl: '/' });
  };

  const accentIsAuto = !customAccent && accent === null;
  // En el celular el panel sube desde abajo (hoja) en lugar de tapar todo
  // desde el costado. Grid.useBreakpoint usa los cortes de antd: md = 768px.
  const screens = Grid.useBreakpoint();
  const isPhone = screens.md === false;

  return (
    <Drawer
      title={t('settings.title')}
      placement={isPhone ? 'bottom' : 'right'}
      open={open}
      onClose={onClose}
      styles={
        isPhone ? { wrapper: { height: '88vh' } } : { wrapper: { width: 440 } }
      }
      destroyOnHidden
      className="settings-panel"
    >
      <Tabs
        defaultActiveKey="appearance"
        className="settings-panel__tabs"
        items={[
          {
            key: 'appearance',
            label: t('settings.tabAppearance'),
            children: (
              <>
                <SettingsPreview />
                {/* ── Apariencia ── */}
                <section className="settings-panel__section">
                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.themeLabel')}
                    </label>
                    <Segmented
                      value={theme}
                      onChange={(v) => setTheme(v as 'light' | 'dark')}
                      options={[
                        { value: 'light', label: t('settings.themeLight') },
                        { value: 'dark', label: t('settings.themeDark') },
                      ]}
                      block
                    />
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.skinLabel')}
                    </label>
                    <p className="settings-panel__hint">
                      {t('settings.skinHint')}
                    </p>
                    <div
                      className="settings-panel__skins-grid"
                      role="radiogroup"
                      aria-label={t('settings.skinLabel')}
                    >
                      {SKIN_ORDER.map((opt) => {
                        const isActive = skin === opt.key;
                        const swatches = getSkinSwatches(opt.key, theme);
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={isActive}
                            className={`settings-panel__skin-card${
                              isActive
                                ? ' settings-panel__skin-card--active'
                                : ''
                            }`}
                            onClick={() => setSkin(opt.key)}
                          >
                            <div className="settings-panel__skin-header">
                              <span className="settings-panel__skin-title">
                                {t(opt.nameKey)}
                              </span>
                              <div className="settings-panel__skin-swatches">
                                {swatches.map((c, i) => (
                                  <span
                                    key={i}
                                    className="settings-panel__skin-swatch"
                                    style={{ background: c }}
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="settings-panel__skin-desc">
                              {t(opt.descKey)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.accentLabel')}
                    </label>
                    <div className="settings-panel__accent-row">
                      <div
                        className="settings-panel__accents"
                        role="radiogroup"
                        aria-label={t('settings.accentLabel')}
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={accentIsAuto}
                          aria-label={t('settings.accentAuto')}
                          title={t('settings.accentAuto')}
                          onClick={() => setAccent(null)}
                          className={`settings-panel__accent settings-panel__accent--auto${
                            accentIsAuto
                              ? ' settings-panel__accent--active'
                              : ''
                          }`}
                        >
                          A
                        </button>
                        {(Object.keys(ACCENT_PRESETS) as AccentPresetKey[]).map(
                          (key) => {
                            const p = ACCENT_PRESETS[key];
                            const isActive = !customAccent && accent === key;
                            return (
                              <button
                                key={key}
                                type="button"
                                role="radio"
                                aria-checked={isActive}
                                aria-label={p.name}
                                title={p.name}
                                onClick={() => setAccent(key)}
                                className={`settings-panel__accent${
                                  isActive
                                    ? ' settings-panel__accent--active'
                                    : ''
                                }`}
                                style={{ background: p.swatch }}
                              />
                            );
                          }
                        )}
                      </div>
                      <ColorPicker
                        value={
                          customAccent ??
                          (accent ? ACCENT_PRESETS[accent].swatch : undefined)
                        }
                        onChange={(c: Color) =>
                          setCustomAccent(c.toHexString())
                        }
                        size="small"
                        showText={false}
                        format="hex"
                        className={`settings-panel__color-picker${
                          customAccent
                            ? ' settings-panel__color-picker--active'
                            : ''
                        }`}
                      />
                    </div>
                    {accentIsAuto && (
                      <p className="settings-panel__hint">
                        {t('settings.accentAutoHint')}
                      </p>
                    )}
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.toneLabel')}
                    </label>
                    <Segmented
                      value={tone}
                      onChange={(v) => setTone(v as ToneKey)}
                      options={[
                        { value: 'default', label: t('settings.toneDefault') },
                        { value: 'warm', label: t('settings.toneWarm') },
                        { value: 'cool', label: t('settings.toneCool') },
                        {
                          value: 'contrast',
                          label: t('settings.toneContrast'),
                        },
                      ]}
                      block
                    />
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.shapeLabel')}
                    </label>
                    <p className="settings-panel__hint">
                      {t('settings.shapeHint')}
                    </p>
                    <Segmented
                      value={shape}
                      onChange={(v) => setShape(v as ShapeKey)}
                      options={SHAPE_ORDER.map((opt) => ({
                        value: opt.key,
                        label: (
                          <span className="settings-panel__shape-option">
                            <span
                              className={`settings-panel__shape-sample settings-panel__shape-sample--${opt.key}`}
                              aria-hidden="true"
                            />
                            {t(opt.labelKey)}
                          </span>
                        ),
                      }))}
                      block
                    />
                  </div>
                </section>
              </>
            ),
          },
          {
            key: 'reading',
            label: t('settings.tabReading'),
            children: (
              <>
                {/* ── Tipografía y densidad ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionTypography')}
                  </h3>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.fontLabel')}
                    </label>
                    <Select
                      value={font}
                      onChange={(v) => setFont(v as FontKey)}
                      className="settings-panel__select"
                      options={[
                        { value: 'system', label: t('settings.fontSystem') },
                        { value: 'serif', label: t('settings.fontSerif') },
                        { value: 'mono', label: t('settings.fontMono') },
                        {
                          value: 'dyslexic',
                          label: t('settings.fontDyslexic'),
                        },
                      ]}
                    />
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.scaleLabel')}
                    </label>
                    <Segmented
                      value={scale}
                      onChange={(v) => setScale(v as ScaleKey)}
                      options={[
                        { value: 'sm', label: 'A' },
                        { value: 'md', label: 'A' },
                        { value: 'lg', label: 'A' },
                        { value: 'xl', label: 'A' },
                      ]}
                      block
                      className="settings-panel__scale"
                    />
                  </div>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.densityLabel')}
                    </label>
                    <Segmented
                      value={density}
                      onChange={(v) => setDensity(v as DensityKey)}
                      options={[
                        {
                          value: 'compact',
                          label: t('settings.densityCompact'),
                        },
                        {
                          value: 'comfortable',
                          label: t('settings.densityComfortable'),
                        },
                        {
                          value: 'spacious',
                          label: t('settings.densitySpacious'),
                        },
                      ]}
                      block
                    />
                  </div>
                </section>

                {/* ── Accesibilidad ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionAccessibility')}
                  </h3>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.motionLabel')}
                    </label>
                    <Segmented
                      value={motion}
                      onChange={(v) => setMotion(v as MotionKey)}
                      options={[
                        { value: 'auto', label: t('settings.motionAuto') },
                        { value: 'reduce', label: t('settings.motionReduce') },
                      ]}
                      block
                    />
                  </div>

                  <div className="settings-panel__field settings-panel__field--inline">
                    <div>
                      <label className="settings-panel__label">
                        {t('settings.saverLabel')}
                      </label>
                      <p className="settings-panel__hint">
                        {t('settings.saverDescription')}
                      </p>
                    </div>
                    <Switch
                      checked={saver === 'on'}
                      onChange={(v) => setSaver(v ? 'on' : 'off')}
                      aria-label={t('settings.saverLabel')}
                    />
                  </div>
                </section>

                {/* ── Idioma ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionLanguage')}
                  </h3>
                  <div className="settings-panel__field">
                    <Select
                      value={locale}
                      onChange={setLocale}
                      className="settings-panel__select"
                      options={SUPPORTED_LOCALES.map((code) => ({
                        value: code,
                        label: LOCALE_LABELS[code],
                      }))}
                      aria-label={t('common.language')}
                    />
                  </div>
                </section>
              </>
            ),
          },
          {
            key: 'account',
            label: t('settings.tabAccount'),
            children: (
              <>
                {/* ── Notificaciones ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionNotifications')}
                  </h3>

                  <div className="settings-panel__field">
                    <Button
                      block
                      onClick={() => {
                        onClose();
                        router.push('/notificaciones');
                      }}
                      className="settings-panel__action"
                    >
                      {t('settings.openNotificationsCenterButton')}
                    </Button>
                    <p className="settings-panel__hint">
                      {t('settings.openNotificationsCenterHint')}
                    </p>
                  </div>

                  <NotificationsSettings />
                </section>

                {/* ── Preferencias comunitarias y spoilers ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionPreferences')}
                  </h3>

                  <div className="settings-panel__field">
                    <label className="settings-panel__label">
                      {t('settings.startPageLabel')}
                    </label>
                    <p className="settings-panel__hint">
                      {t('settings.startPageHint')}
                    </p>
                    <Select
                      value={startPage}
                      onChange={(value: StartPageOption) => {
                        setStartPage(value);
                        setStartPagePreference(value);
                      }}
                      className="settings-panel__select"
                      options={[
                        {
                          value: 'landing',
                          label: t('settings.startPageLanding'),
                        },
                        {
                          value: 'watching',
                          label: t('settings.startPageWatching'),
                        },
                        {
                          value: 'catalogo',
                          label: t('settings.startPageCatalogo'),
                        },
                        { value: 'ver', label: t('settings.startPageVer') },
                        {
                          value: 'estrenos',
                          label: t('settings.startPageEstrenos'),
                        },
                      ]}
                      aria-label={t('settings.startPageLabel')}
                    />
                  </div>

                  <div className="settings-panel__field settings-panel__field--inline">
                    <div>
                      <label className="settings-panel__label">
                        {t('settings.defaultCommentPrivateLabel')}
                      </label>
                      <p className="settings-panel__hint">
                        {t('settings.defaultCommentPrivateHint')}
                      </p>
                    </div>
                    <Switch
                      checked={defaultCommentPrivate}
                      onChange={(v) => {
                        setDefaultCommentPrivate(v);
                        if (typeof window !== 'undefined') {
                          window.localStorage.setItem(
                            'comment-default-private',
                            String(v)
                          );
                        }
                      }}
                    />
                  </div>

                  <div className="settings-panel__field settings-panel__field--inline">
                    <div>
                      <label className="settings-panel__label">
                        {t('settings.spoilerFreeLabel')}
                      </label>
                      <p className="settings-panel__hint">
                        {t('settings.spoilerFreeHint')}
                      </p>
                    </div>
                    <Switch
                      checked={spoilerFree}
                      onChange={setSpoilerFree}
                      aria-label={t('settings.spoilerFreeLabel')}
                    />
                  </div>
                </section>

                {/* ── Datos y privacidad ── */}
                <section className="settings-panel__section">
                  <h3 className="settings-panel__section-title">
                    {t('settings.sectionDataPrivacy')}
                  </h3>

                  <div className="settings-panel__field">
                    <Button
                      block
                      loading={clearing}
                      onClick={handleClearCaches}
                      className="settings-panel__action"
                    >
                      {t('settings.clearCachesButton')}
                    </Button>
                    <p className="settings-panel__hint">
                      {t('settings.clearCachesDescription')}
                    </p>
                  </div>

                  <div className="settings-panel__field">
                    <Popconfirm
                      title={t('settings.resetSwConfirm')}
                      onConfirm={handleResetServiceWorker}
                      okText="OK"
                      cancelText={t('settings.closeButton')}
                    >
                      <Button
                        block
                        loading={resettingSw}
                        className="settings-panel__action"
                      >
                        {t('settings.resetSwButton')}
                      </Button>
                    </Popconfirm>
                    <p className="settings-panel__hint">
                      {t('settings.resetSwDescription')}
                    </p>
                  </div>

                  <div className="settings-panel__field">
                    <Popconfirm
                      title={t('settings.closeAllSessionsConfirm')}
                      onConfirm={handleSignOutEverywhere}
                      okText="OK"
                      cancelText={t('settings.closeButton')}
                    >
                      <Button block danger className="settings-panel__action">
                        {t('settings.closeAllSessionsButton')}
                      </Button>
                    </Popconfirm>
                    <p className="settings-panel__hint">
                      {t('settings.closeOtherSessionsDescription')}
                    </p>
                  </div>

                  <div className="settings-panel__field">
                    <Button block disabled className="settings-panel__action">
                      {t('settings.deleteAccountButton')}
                    </Button>
                    <p className="settings-panel__hint">
                      {t('settings.deleteAccountDescription')}
                    </p>
                  </div>
                </section>

                {/* ── Reset ── */}
                <section className="settings-panel__section settings-panel__section--reset">
                  <Popconfirm
                    title={t('settings.resetConfirm')}
                    onConfirm={() => {
                      resetPreferences();
                      setStartPage(DEFAULT_START_PAGE);
                      setStartPagePreference(DEFAULT_START_PAGE);
                    }}
                    okText="OK"
                    cancelText={t('settings.closeButton')}
                  >
                    <Button block type="text" className="settings-panel__reset">
                      {t('settings.resetButton')}
                    </Button>
                  </Popconfirm>
                </section>
              </>
            ),
          },
        ]}
      />
    </Drawer>
  );
}
