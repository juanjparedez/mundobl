'use client';

import { ReactNode } from 'react';
import { Tag } from 'antd';
import {
  BookOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  UserOutlined,
  BankOutlined,
  ReadOutlined,
  PlayCircleOutlined,
  HeartFilled,
  EyeOutlined,
} from '@ant-design/icons';
import Image from 'next/image';
import { PosterPreview } from '@/components/common/PosterPreview/PosterPreview';
import Link from 'next/link';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { PosterPlaceholder } from '@/components/common/PosterPlaceholder/PosterPlaceholder';
import { isDirectServedImageUrl, cardImageUrl } from '@/lib/image-helpers';
import { MetadataChip } from './MetadataPrimitives/MetadataPrimitives';
import './SeriesHeader.css';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { shouldShowDuration, shouldShowEpisodes } from '@/types/content';
import { interpolateMessage } from '@/lib/i18n-format';
import type { TranslationKey } from '@/i18n/messages';

interface SeriesHeaderProps {
  series: {
    id: number;
    title: string;
    originalTitle?: string | null;
    year?: number | null;
    type: string;
    durationMinutes?: number | null;
    basedOn?: string | null;
    format: string;
    imageUrl?: string | null;
    imageThumbUrl?: string | null;
    synopsis?: string | null;
    overallRating?: number | null;
    country?: {
      name: string;
      code?: string | null;
    } | null;
    productionCompany?: {
      name: string;
    } | null;
    universe?: {
      name: string;
    } | null;
    tags?: Array<{
      tag: {
        id: number;
        name: string;
        category?: string | null;
      };
    }>;
    directors?: Array<{
      director: { id: number; name: string };
    }>;
    actors?: Array<{
      isMain: boolean;
      character?: string | null;
      actor: { id: number; name: string };
    }>;
  };
  // Indicadores rapidos: si hay reseña publicada y/o contenido embebido
  // mostramos chips clickeables a su seccion correspondiente.
  hasReview?: boolean;
  hasContent?: boolean;
  favoriteCount?: number;
  currentlyWatchingCount?: number;
  actionsSlot?: ReactNode;
}

export function SeriesHeader({
  series,
  hasReview = false,
  hasContent = false,
  favoriteCount,
  currentlyWatchingCount,
  actionsSlot,
}: SeriesHeaderProps) {
  const { t } = useLocale();

  const mainActors = series.actors?.filter((a) => a.isMain).slice(0, 4) ?? [];
  const directors = series.directors?.slice(0, 2) ?? [];
  const hasQuickCast = mainActors.length > 0 || directors.length > 0;
  const imageUrl = series.imageUrl;
  // El poster chico del header (260x390, priority/LCP) SI se beneficia de la
  // miniatura de card. El backdrop de fondo (100vw, mas abajo) se queda con
  // el master: es un fondo grande, no un thumbnail.
  const posterThumb = cardImageUrl(series);

  return (
    <section className="series-hero">
      {imageUrl && (
        <div className="series-hero__backdrop" aria-hidden="true">
          <Image
            src={imageUrl}
            alt=""
            fill
            sizes="(max-width: 768px) 0px, 100vw"
            quality={70}
            fetchPriority="low"
            unoptimized={isDirectServedImageUrl(imageUrl)}
            className="series-hero__backdrop-img"
          />
        </div>
      )}
      <div className="series-hero__veil" aria-hidden="true" />

      <div className="series-header">
        <aside className="series-header__aside">
          {imageUrl ? (
            <div className="series-header__image">
              <PosterPreview
                src={imageUrl}
                alt={series.title}
                openLabel={t('qualitySupport.openImage')}
                errorLabel={t('qualitySupport.imageError')}
                controls={{
                  zoomIn: t('qualitySupport.zoomIn'),
                  zoomOut: t('qualitySupport.zoomOut'),
                  close: t('qualitySupport.close'),
                }}
              >
                <Image
                  src={posterThumb ?? imageUrl}
                  alt={series.title}
                  width={260}
                  height={390}
                  sizes="(max-width: 640px) 110px, (max-width: 900px) 180px, 230px"
                  quality={72}
                  priority
                  unoptimized={isDirectServedImageUrl(posterThumb ?? imageUrl)}
                />
              </PosterPreview>
            </div>
          ) : (
            // Sin poster el grid igual reserva la columna: el placeholder
            // ocupa el mismo lugar para que el titulo no quede corrido.
            <div className="series-header__image series-header__image--placeholder">
              <PosterPlaceholder
                title={series.title}
                typeLabel={getTypeLabel(series.type, t)}
              />
            </div>
          )}
        </aside>

        <div className="series-header__content">
          <div className="series-header__identity">
            {series.universe && (
              <div className="series-header__universe">
                <span className="series-header__muted">
                  {t('seriesHeader.universe')}:{' '}
                  <strong>{series.universe.name}</strong>
                </span>
              </div>
            )}

            <h1 className="series-header__title">{series.title}</h1>

            {series.originalTitle && series.originalTitle !== series.title && (
              <span className="series-header__original-title">
                {t('seriesHeader.originalTitle')}: {series.originalTitle}
              </span>
            )}
          </div>
          <div className="series-header__meta">
            {series.country && (
              <MetadataChip
                filter="country"
                value={series.country.name}
                icon={<CountryFlag code={series.country.code} />}
                label={series.country.name}
              />
            )}

            {series.year && <MetadataChip filter="year" value={series.year} />}

            <MetadataChip
              filter="type"
              value={series.type}
              color={getTypeColor(series.type)}
              label={getTypeLabel(series.type, t)}
            />

            {/* Duracion al lado del tipo: en una peli o un corto es el dato
                que el usuario busca, y es justo donde antes no habia nada. */}
            {shouldShowDuration(series.type) && series.durationMinutes && (
              <span
                className="series-header__meta-item"
                // El chip muestra solo "45 min": el title aclara si eso es
                // la pieza entera o cada episodio.
                title={
                  shouldShowEpisodes(series.type)
                    ? t('seriesInfo.fieldDurationPerEpisode')
                    : t('seriesInfo.fieldDuration')
                }
              >
                <ClockCircleOutlined />{' '}
                {interpolateMessage(t('seriesHeader.durationMinutes'), {
                  minutes: String(series.durationMinutes),
                })}
              </span>
            )}

            {series.format === 'vertical' && (
              <MetadataChip
                filter="format"
                value="vertical"
                color="orange"
                label={`📲 ${t('seriesHeader.formatVertical')}`}
              />
            )}

            {series.basedOn && (
              <span className="series-header__meta-item">
                <BookOutlined />{' '}
                {interpolateMessage(t('seriesHeader.basedOn'), {
                  label: getBasedOnLabel(series.basedOn),
                })}
              </span>
            )}

            {series.overallRating && (
              <Tag color="gold" className="series-header__rating-tag">
                ★ {series.overallRating}/10
              </Tag>
            )}

            {favoriteCount !== undefined && favoriteCount > 0 && (
              <span
                className="series-header__community-badge"
                title={t('seriesHeader.favoritesTitle')}
              >
                <HeartFilled className="series-header__community-icon series-header__community-icon--fav" />
                {favoriteCount === 1
                  ? t('seriesHeader.favoritesOne')
                  : interpolateMessage(t('seriesHeader.favoritesMany'), {
                      n: String(favoriteCount),
                    })}
              </span>
            )}

            {currentlyWatchingCount !== undefined &&
              currentlyWatchingCount > 0 && (
                <span
                  className="series-header__community-badge series-header__community-badge--watching"
                  title={t('seriesHeader.watchingNowTitle')}
                >
                  <EyeOutlined className="series-header__community-icon series-header__community-icon--watching" />
                  {interpolateMessage(t('seriesHeader.watchingNow'), {
                    n: String(currentlyWatchingCount),
                  })}
                </span>
              )}

            {series.productionCompany && (
              <MetadataChip
                filter="productionCompany"
                value={series.productionCompany.name}
                icon={<BankOutlined />}
                label={series.productionCompany.name}
                color="cyan"
              />
            )}

            {hasContent && (
              <a
                href="#series-section-content"
                className="series-header__status-chip"
                aria-label={t('seriesHeader.goToContent')}
              >
                <PlayCircleOutlined /> {t('seriesHeader.hasContent')}
              </a>
            )}

            {hasReview && (
              <a
                href="#series-section-reviews"
                className="series-header__status-chip series-header__status-chip--gold"
                aria-label={t('seriesHeader.goToReviews')}
              >
                <ReadOutlined /> {t('seriesHeader.hasReview')}
              </a>
            )}
          </div>

          {series.synopsis && (
            <div className="series-header__synopsis">
              <p>{series.synopsis}</p>
              <a href="#series-section-info">
                {t('titleExperience.readSynopsis')}
              </a>
            </div>
          )}

          {hasQuickCast && (
            <div className="series-header__quick-cast">
              {directors.length > 0 && (
                <div className="series-header__cast-row">
                  <span className="series-header__cast-label">
                    <UserOutlined />{' '}
                    {directors.length === 1
                      ? t('seriesHeader.directorSingular')
                      : t('seriesHeader.directorPlural')}
                  </span>
                  <span className="series-header__cast-names">
                    {/* Antes era texto plano: los actores linkeaban a su ficha
                        y los directores no, aunque /directores/[id] existe. */}
                    {directors.map((d, i) => (
                      <span key={d.director.id}>
                        {i > 0 && (
                          <span className="series-header__cast-sep"> · </span>
                        )}
                        <Link
                          href={`/directores/${d.director.id}`}
                          prefetch={false}
                          className="series-header__cast-link"
                        >
                          {d.director.name}
                        </Link>
                      </span>
                    ))}
                  </span>
                </div>
              )}
              {mainActors.length > 0 && (
                <div className="series-header__cast-row">
                  <span className="series-header__cast-label">
                    <TeamOutlined /> {t('seriesHeader.cast')}
                  </span>
                  <span className="series-header__cast-names">
                    {mainActors.map((a, i) => (
                      <span key={a.actor.id}>
                        {i > 0 && (
                          <span className="series-header__cast-sep"> · </span>
                        )}
                        <Link
                          href={`/actores/${a.actor.id}`}
                          prefetch={false}
                          className="series-header__cast-link"
                        >
                          {a.actor.name}
                        </Link>
                        {a.character && (
                          <span className="series-header__cast-char">
                            {' '}
                            ({a.character})
                          </span>
                        )}
                      </span>
                    ))}
                  </span>
                </div>
              )}
            </div>
          )}

          {series.tags && series.tags.length > 0 && (
            <div className="series-header__tags">
              {series.tags.map((st) => (
                <MetadataChip
                  key={st.tag.id}
                  filter="tag"
                  value={st.tag.id}
                  color="purple"
                  label={st.tag.name}
                />
              ))}
            </div>
          )}
        </div>

        {actionsSlot && (
          <div className="series-header__actions">{actionsSlot}</div>
        )}
      </div>
    </section>
  );
}

function getTypeColor(type: string): string {
  switch (type.toLowerCase()) {
    case 'serie':
      return 'blue';
    case 'pelicula':
      return 'purple';
    case 'corto':
      return 'orange';
    case 'especial':
      return 'green';
    case 'anime':
      return 'magenta';
    case 'reality':
      return 'gold';
    default:
      return 'default';
  }
}

function getTypeLabel(
  type: string,
  t: (key: TranslationKey) => string
): string {
  switch (type.toLowerCase()) {
    case 'serie':
      return t('seriesHeader.typeSerie');
    case 'pelicula':
      return t('seriesHeader.typePelicula');
    case 'corto':
      return t('seriesHeader.typeCorto');
    case 'especial':
      return t('seriesHeader.typeEspecial');
    case 'anime':
      return t('seriesHeader.typeAnime');
    case 'reality':
      return t('seriesHeader.typeReality');
    default:
      return type;
  }
}

function getBasedOnLabel(basedOn: string): string {
  switch (basedOn.toLowerCase()) {
    case 'libro':
      return 'libro';
    case 'novela':
      return 'novela';
    case 'corto':
      return 'cuento';
    case 'manga':
      return 'manga';
    case 'anime':
      return 'anime';
    default:
      return basedOn;
  }
}
