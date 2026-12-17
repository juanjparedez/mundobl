/**
 * Tipos para el sistema de temas y preferencias de usuario.
 */

export type ThemeMode = 'light' | 'dark';

export type ToneKey = 'default' | 'warm' | 'cool' | 'contrast';
export type FontKey = 'system' | 'serif' | 'mono' | 'dyslexic';
export type ScaleKey = 'sm' | 'md' | 'lg' | 'xl';
export type DensityKey = 'compact' | 'comfortable' | 'spacious';
export type MotionKey = 'auto' | 'reduce';
export type SaverKey = 'off' | 'on';
/** Forma de botones, inputs, tarjetas y chips. 'round' es la de siempre. */
export type ShapeKey = 'round' | 'soft' | 'square';

export type SkinKey =
  | 'default'
  | 'premium'
  | 'sakura'
  | 'midnight'
  | 'journal'
  | 'neon';

export type { AccentPresetKey } from '@/lib/theme.config';

export interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  /** Acento elegido explicitamente por el usuario. `null` = "automatico":
   *  se usa el acento sugerido por la skin activa. La eleccion explicita
   *  del usuario SIEMPRE gana sobre la sugerencia de la skin. */
  accent: import('@/lib/theme.config').AccentPresetKey | null;
  setAccent: (
    accent: import('@/lib/theme.config').AccentPresetKey | null
  ) => void;
  /** Hex custom (#rrggbb). Si esta seteado, sobreescribe al acento y se
   *  derivan hover/active/outline automaticamente. */
  customAccent: string | null;
  setCustomAccent: (hex: string | null) => void;
  tone: ToneKey;
  setTone: (tone: ToneKey) => void;
  font: FontKey;
  setFont: (font: FontKey) => void;
  scale: ScaleKey;
  setScale: (scale: ScaleKey) => void;
  density: DensityKey;
  setDensity: (density: DensityKey) => void;
  motion: MotionKey;
  setMotion: (motion: MotionKey) => void;
  saver: SaverKey;
  setSaver: (saver: SaverKey) => void;
  skin: SkinKey;
  setSkin: (skin: SkinKey) => void;
  shape: ShapeKey;
  setShape: (shape: ShapeKey) => void;
  resetPreferences: () => void;
}
