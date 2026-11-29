'use client';

import { LikeOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { interpolateMessage } from '@/lib/i18n-format';
import './SeriesStats.css';

export interface SeriesStatsProps {
  /** Reproducciones sumadas de los videos oficiales en YouTube. */
  views?: number | null;
  /** "Me gusta" sumados de esos mismos videos. */
  likes?: number | null;
  className?: string;
}

/**
 * Contadores publicos de YouTube de una serie, compactos ("2,3 M").
 *
 * Son los numeros de los videos oficiales, no vistas de MundoBL, y el
 * tooltip lo dice. Sin datos no se renderiza nada: mejor ningun numero que
 * un "0" que nadie midio.
 */
/** Un formateador por locale. Crear un Intl.NumberFormat cuesta: antes
 *  se creaba uno por card en cada render, y en /ver era el componente que
 *  mas CPU gastaba al hidratar (medido el 2026-11-29). */
const compactFormatters = new Map<string, Intl.NumberFormat>();

function compactFormatter(locale: string): Intl.NumberFormat {
  let formatter = compactFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      notation: 'compact',
      maximumFractionDigits: 1,
    });
    compactFormatters.set(locale, formatter);
  }
  return formatter;
}

export function SeriesStats({ views, likes, className }: SeriesStatsProps) {
  const { t, locale } = useLocale();
  if (!views && !likes) return null;

  const compact = compactFormatter(locale);

  // `title` nativo y no <Tooltip> de antd: va en cada card de cada
  // carrusel, y un Tooltip por card sumaba un Trigger con sus refs y
  // listeners a cada una.
  return (
    <span
      className={['series-stats', className].filter(Boolean).join(' ')}
      title={t('seriesStats.source')}
    >
      {views ? (
        <span
          className="series-stats__item"
          aria-label={interpolateMessage(t('seriesStats.views'), {
            n: compact.format(views),
          })}
        >
          <PlayCircleOutlined aria-hidden /> {compact.format(views)}
        </span>
      ) : null}
      {likes ? (
        <span
          className="series-stats__item"
          aria-label={interpolateMessage(t('seriesStats.likes'), {
            n: compact.format(likes),
          })}
        >
          <LikeOutlined aria-hidden /> {compact.format(likes)}
        </span>
      ) : null}
    </span>
  );
}
