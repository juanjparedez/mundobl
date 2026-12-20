'use client';

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import { ConfigProvider } from 'antd';
import type { Locale } from 'antd/es/locale';
import esES from 'antd/locale/es_ES';
import enUS from 'antd/locale/en_US';
import itIT from 'antd/locale/it_IT';
import deDE from 'antd/locale/de_DE';
import frFR from 'antd/locale/fr_FR';
import jaJP from 'antd/locale/ja_JP';
import koKR from 'antd/locale/ko_KR';
import zhCN from 'antd/locale/zh_CN';
import zhTW from 'antd/locale/zh_TW';
import thTH from 'antd/locale/th_TH';
import {
  buildDefaultTheme,
  buildTheme,
  isDefaultThemeSelection,
  ACCENT_PRESETS,
  readableTextOn,
  resolveAccentColors,
  type AccentPresetKey,
} from '../theme.config';
import type {
  ThemeMode,
  ThemeContextType,
  ToneKey,
  FontKey,
  ScaleKey,
  DensityKey,
  MotionKey,
  SaverKey,
  SkinKey,
  ShapeKey,
} from '@/types/theme.types';
import { useLocale } from './LocaleProvider';
import {
  ANTD_VARS_STORAGE_KEY,
  clearAntdThemeVars,
  readThemeSignature,
  removeAntdThemeBoot,
  saveAntdThemeVars,
} from '../antd-theme-vars';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const { t } = useLocale();
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(t('themeProvider.useThemeError'));
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

const STORAGE_KEYS = {
  theme: 'theme',
  accent: 'theme-accent',
  customAccent: 'theme-accent-custom',
  tone: 'theme-tone',
  font: 'theme-font',
  scale: 'theme-scale',
  density: 'theme-density',
  motion: 'theme-motion',
  saver: 'theme-saver',
  skin: 'theme-skin',
  shape: 'theme-shape',
  /** Colores del acento ya resueltos; los lee el script del <head>. */
  accentVars: 'theme-accent-vars',
  /** Variables del tema de antd ya resueltas; tambien las lee el <head>. */
  antdVars: ANTD_VARS_STORAGE_KEY,
} as const;

/** Claves de preferencias que ya no existen y se limpian al montar, para no
 *  dejar basura en el localStorage de usuarios que vienen de versiones
 *  anteriores. `theme-preset` era el "modo de experiencia" que reconfiguraba
 *  vista y densidad por detras; se elimino a favor de la config granular. */
const LEGACY_STORAGE_KEYS = ['theme-preset'] as const;

const HEX6_REGEX = /^#?[0-9a-f]{6}$/i;

function normalizeHex(value: string): string | null {
  if (!HEX6_REGEX.test(value)) return null;
  return value.startsWith('#')
    ? value.toLowerCase()
    : `#${value.toLowerCase()}`;
}

const VALID_TONES: ToneKey[] = ['default', 'warm', 'cool', 'contrast'];
const VALID_FONTS: FontKey[] = ['system', 'serif', 'mono', 'dyslexic'];
const VALID_SCALES: ScaleKey[] = ['sm', 'md', 'lg', 'xl'];
const VALID_DENSITIES: DensityKey[] = ['compact', 'comfortable', 'spacious'];
const VALID_MOTIONS: MotionKey[] = ['auto', 'reduce'];
const VALID_SAVERS: SaverKey[] = ['off', 'on'];
const VALID_SHAPES: ShapeKey[] = ['round', 'soft', 'square'];
const VALID_SKINS: SkinKey[] = [
  'default',
  'premium',
  'sakura',
  'midnight',
  'journal',
  'neon',
];

function pick<T extends string>(
  raw: string | null,
  valid: T[],
  fallback: T
): T {
  return raw && (valid as string[]).includes(raw) ? (raw as T) : fallback;
}

interface ThemeState {
  theme: ThemeMode;
  /** `null` = automatico: se usa el acento sugerido por la skin activa. */
  accent: AccentPresetKey | null;
  customAccent: string | null;
  tone: ToneKey;
  font: FontKey;
  scale: ScaleKey;
  density: DensityKey;
  motion: MotionKey;
  saver: SaverKey;
  skin: SkinKey;
  shape: ShapeKey;
  mounted: boolean;
}

function applyAccentVars(
  accent: AccentPresetKey | null,
  customAccent: string | null,
  mode: ThemeMode,
  skin: SkinKey
): void {
  const colors = resolveAccentColors(accent, customAccent, mode, skin);
  const root = document.documentElement;
  root.style.setProperty('--primary-color', colors.primary);
  root.style.setProperty('--primary-color-hover', colors.hover);
  root.style.setProperty('--primary-color-active', colors.active);
  root.style.setProperty('--primary-color-outline', colors.outline);
  // Texto legible sobre el acento. Existia solo dentro de la config de antd,
  // asi que cualquier CSS que pintara un fondo con --primary-color tenia que
  // adivinar el color del texto — y con acentos claros (gold, pastel)
  // adivinaba mal. Expuesto como token, deja de ser un problema de cada .css.
  const textOnPrimary = readableTextOn(colors.primary);
  root.style.setProperty('--text-on-primary', textOnPrimary);
  // Copia de los colores ya resueltos para el script del <head>
  // (app/layout.tsx): asi el acento sale bien desde el primer pintado y no
  // parpadea del acento por defecto al del usuario cuando hidrata React.
  try {
    localStorage.setItem(
      STORAGE_KEYS.accentVars,
      JSON.stringify({ ...colors, textOnPrimary })
    );
  } catch {
    /* quota or private mode: silent */
  }
}

function applyDataAttribute(name: string, value: string, defaultValue: string) {
  const el = document.documentElement;
  if (value === defaultValue) {
    el.removeAttribute(`data-${name}`);
  } else {
    el.setAttribute(`data-${name}`, value);
  }
}

const DEFAULTS: Omit<ThemeState, 'mounted'> = {
  theme: 'dark',
  accent: null,
  customAccent: null,
  tone: 'default',
  font: 'system',
  scale: 'md',
  density: 'comfortable',
  motion: 'auto',
  saver: 'off',
  skin: 'default',
  shape: 'round',
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { locale } = useLocale();
  const pathname = usePathname();
  const [state, setState] = useState<ThemeState>({
    ...DEFAULTS,
    mounted: false,
  });
  /** Firma de las preferencias con las que esta pestaña guardo el tema. */
  const savedSignature = useRef<string | null>(null);

  useEffect(() => {
    const get = (key: string) => localStorage.getItem(key);

    LEGACY_STORAGE_KEYS.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        /* silent */
      }
    });

    const theme: ThemeMode =
      get(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark';
    const accentRaw = get(STORAGE_KEYS.accent) as AccentPresetKey | null;
    const accent: AccentPresetKey | null =
      accentRaw && accentRaw in ACCENT_PRESETS ? accentRaw : null;
    const customAccent = normalizeHex(get(STORAGE_KEYS.customAccent) ?? '');

    const tone = pick(get(STORAGE_KEYS.tone), VALID_TONES, DEFAULTS.tone);
    const font = pick(get(STORAGE_KEYS.font), VALID_FONTS, DEFAULTS.font);
    const scale = pick(get(STORAGE_KEYS.scale), VALID_SCALES, DEFAULTS.scale);
    const density = pick(
      get(STORAGE_KEYS.density),
      VALID_DENSITIES,
      DEFAULTS.density
    );
    const motion = pick(
      get(STORAGE_KEYS.motion),
      VALID_MOTIONS,
      DEFAULTS.motion
    );
    const saver = pick(get(STORAGE_KEYS.saver), VALID_SAVERS, DEFAULTS.saver);
    const skin = pick(get(STORAGE_KEYS.skin), VALID_SKINS, DEFAULTS.skin);
    const shape = pick(get(STORAGE_KEYS.shape), VALID_SHAPES, DEFAULTS.shape);

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-skin', skin);
    applyAccentVars(accent, customAccent, theme, skin);
    applyDataAttribute('tone', tone, DEFAULTS.tone);
    applyDataAttribute('font', font, DEFAULTS.font);
    applyDataAttribute('scale', scale, DEFAULTS.scale);
    applyDataAttribute('density', density, DEFAULTS.density);
    applyDataAttribute('motion', motion, DEFAULTS.motion);
    applyDataAttribute('saver', saver, DEFAULTS.saver);
    applyDataAttribute('shape', shape, DEFAULTS.shape);

    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration: read localStorage on mount
    setState({
      theme,
      accent,
      customAccent,
      tone,
      font,
      scale,
      density,
      motion,
      saver,
      skin,
      shape,
      mounted: true,
    });
  }, []);

  const persist = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* quota or private mode: silent */
    }
  };

  const remove = (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* silent */
    }
  };

  const applyTheme = (newTheme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme: newTheme }));
    persist(STORAGE_KEYS.theme, newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    applyAccentVars(state.accent, state.customAccent, newTheme, state.skin);
  };

  const toggleTheme = () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  };

  const handleSetTheme = (newTheme: ThemeMode) => {
    applyTheme(newTheme);
  };

  const handleSetAccent = (newAccent: AccentPresetKey | null) => {
    if (newAccent !== null && !(newAccent in ACCENT_PRESETS)) return;
    // Elegir un acento (o volver a "automatico") desactiva el hex custom.
    setState((prev) => ({ ...prev, accent: newAccent, customAccent: null }));
    if (newAccent === null) {
      remove(STORAGE_KEYS.accent);
    } else {
      persist(STORAGE_KEYS.accent, newAccent);
    }
    remove(STORAGE_KEYS.customAccent);
    applyAccentVars(newAccent, null, state.theme, state.skin);
  };

  const handleSetCustomAccent = (hex: string | null) => {
    if (hex === null) {
      setState((prev) => ({ ...prev, customAccent: null }));
      remove(STORAGE_KEYS.customAccent);
      applyAccentVars(state.accent, null, state.theme, state.skin);
      return;
    }
    const normalized = normalizeHex(hex);
    if (!normalized) return;
    setState((prev) => ({ ...prev, customAccent: normalized }));
    persist(STORAGE_KEYS.customAccent, normalized);
    applyAccentVars(state.accent, normalized, state.theme, state.skin);
  };

  const handleSetTone = (newTone: ToneKey) => {
    setState((prev) => ({ ...prev, tone: newTone }));
    persist(STORAGE_KEYS.tone, newTone);
    applyDataAttribute('tone', newTone, DEFAULTS.tone);
  };

  const handleSetFont = (newFont: FontKey) => {
    setState((prev) => ({ ...prev, font: newFont }));
    persist(STORAGE_KEYS.font, newFont);
    applyDataAttribute('font', newFont, DEFAULTS.font);
  };

  const handleSetScale = (newScale: ScaleKey) => {
    setState((prev) => ({ ...prev, scale: newScale }));
    persist(STORAGE_KEYS.scale, newScale);
    applyDataAttribute('scale', newScale, DEFAULTS.scale);
  };

  const handleSetDensity = (newDensity: DensityKey) => {
    setState((prev) => ({ ...prev, density: newDensity }));
    persist(STORAGE_KEYS.density, newDensity);
    applyDataAttribute('density', newDensity, DEFAULTS.density);
  };

  const handleSetMotion = (newMotion: MotionKey) => {
    setState((prev) => ({ ...prev, motion: newMotion }));
    persist(STORAGE_KEYS.motion, newMotion);
    applyDataAttribute('motion', newMotion, DEFAULTS.motion);
  };

  const handleSetSaver = (newSaver: SaverKey) => {
    setState((prev) => ({ ...prev, saver: newSaver }));
    persist(STORAGE_KEYS.saver, newSaver);
    applyDataAttribute('saver', newSaver, DEFAULTS.saver);
  };

  /**
   * Cambiar de skin solo cambia la atmosfera visual: NO toca el modo
   * claro/oscuro, la densidad, la tipografia ni ninguna otra preferencia.
   * Lo unico que puede moverse es el acento, y solo si el usuario todavia
   * no eligio uno propio (en ese caso se toma el sugerido por la skin).
   */
  const handleSetSkin = (newSkin: SkinKey) => {
    setState((prev) => ({ ...prev, skin: newSkin }));
    persist(STORAGE_KEYS.skin, newSkin);
    document.documentElement.setAttribute('data-skin', newSkin);
    applyAccentVars(state.accent, state.customAccent, state.theme, newSkin);
  };

  const handleSetShape = (newShape: ShapeKey) => {
    setState((prev) => ({ ...prev, shape: newShape }));
    persist(STORAGE_KEYS.shape, newShape);
    applyDataAttribute('shape', newShape, DEFAULTS.shape);
  };

  const resetPreferences = () => {
    Object.values(STORAGE_KEYS).forEach(remove);
    setState({ ...DEFAULTS, mounted: true });
    document.documentElement.setAttribute('data-theme', DEFAULTS.theme);
    document.documentElement.setAttribute('data-skin', DEFAULTS.skin);
    applyAccentVars(
      DEFAULTS.accent,
      DEFAULTS.customAccent,
      DEFAULTS.theme,
      DEFAULTS.skin
    );
    (
      ['tone', 'font', 'scale', 'density', 'motion', 'saver', 'shape'] as const
    ).forEach((k) => document.documentElement.removeAttribute(`data-${k}`));
  };

  // Antes de montar se dibuja con el tema por defecto: el script del <head>
  // (app/layout.tsx) ya aplico los atributos del usuario, asi que las
  // variables CSS salen bien desde el primer pintado, y tambien las de antd
  // si hay copia guardada (lib/antd-theme-vars.ts). Devolver null
  // aca dejaba el HTML de todas las paginas vacio (Google y primer pintado).

  const accentColors = resolveAccentColors(
    state.accent,
    state.customAccent,
    state.theme,
    state.skin
  );
  // El tema por defecto tiene que salir identico al de public/antd.css
  // (scripts/generate-antd-css.ts), key de variables CSS incluida.
  const isDefaultTheme = isDefaultThemeSelection(
    state.theme,
    state.skin,
    state.accent,
    state.customAccent,
    state.shape
  );
  const currentTheme = isDefaultTheme
    ? buildDefaultTheme()
    : buildTheme(state.theme, accentColors, state.skin, state.shape);
  const themeSelection = [
    state.theme,
    state.skin,
    state.accent,
    state.customAccent,
    state.shape,
  ].join('|');

  // Las variables de antd que puso el script del <head> sobran en cuanto rige
  // el tema real. Layout effect: corre en el mismo commit en que antd inyecta
  // el tema del usuario, antes de pintar, sin un cuadro con el por defecto.
  useLayoutEffect(() => {
    if (state.mounted) removeAntdThemeBoot();
  }, [state.mounted]);

  // Un cambio de tema reemplaza la copia guardada para la proxima carga.
  useEffect(() => {
    if (!state.mounted) return;
    savedSignature.current = readThemeSignature();
    if (isDefaultTheme) clearAntdThemeVars();
    else saveAntdThemeVars(savedSignature.current, false);
  }, [state.mounted, isDefaultTheme, themeSelection]);

  // Cada pagina monta componentes distintos: sus variables se suman despues
  // de navegar (con margen, la pagina puede llegar despues de loading.tsx) y
  // al salir de la pestaña.
  useEffect(() => {
    if (!state.mounted || isDefaultTheme) return;
    const merge = () => {
      const signature = readThemeSignature();
      // Otra pestaña cambio las preferencias: este tema ya no es el elegido.
      if (signature !== savedSignature.current) return;
      saveAntdThemeVars(signature, true);
    };
    const timer = window.setTimeout(merge, 3000);
    const onHide = () => {
      if (document.visibilityState === 'hidden') merge();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [state.mounted, isDefaultTheme, pathname]);

  const antdLocaleMap: Record<string, Locale> = {
    es: esES,
    en: enUS,
    it: itIT,
    de: deDE,
    fr: frFR,
    ja: jaJP,
    ko: koKR,
    'zh-CN': zhCN,
    'zh-TW': zhTW,
    th: thTH,
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: state.theme,
        toggleTheme,
        setTheme: handleSetTheme,
        accent: state.accent,
        setAccent: handleSetAccent,
        customAccent: state.customAccent,
        setCustomAccent: handleSetCustomAccent,
        tone: state.tone,
        setTone: handleSetTone,
        font: state.font,
        setFont: handleSetFont,
        scale: state.scale,
        setScale: handleSetScale,
        density: state.density,
        setDensity: handleSetDensity,
        motion: state.motion,
        setMotion: handleSetMotion,
        saver: state.saver,
        setSaver: handleSetSaver,
        skin: state.skin,
        setSkin: handleSetSkin,
        shape: state.shape,
        setShape: handleSetShape,
        resetPreferences,
      }}
    >
      <ConfigProvider
        theme={currentTheme}
        locale={antdLocaleMap[locale] ?? esES}
        componentSize={state.density === 'compact' ? 'small' : 'middle'}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
