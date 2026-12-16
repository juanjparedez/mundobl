'use client';

import Link from 'next/link';
import { Tag } from 'antd';
import {
  ArrowLeftOutlined,
  BulbOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { MediaCard } from '@/components/design-system';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { cardImageUrl, isDirectServedImageUrl } from '@/lib/image-helpers';
import { getSeriesUrl } from '@/lib/slug';
import { useLocale } from '@/lib/providers/LocaleProvider';
import type { TranslationKey } from '@/i18n/messages';
import './GlossaryTermDetail.css';

interface GlossaryTag {
  id: number;
  name: string;
}

interface GlossaryTermInfo {
  id: number;
  slug: string;
  term: string;
  transliteration: string | null;
  country: string;
  category: string;
  meaning: string;
  context: string;
  commonMistake: string | null;
  examples: string | null;
  sourceName: string | null;
  sourceUrl: string | null;
  tags: GlossaryTag[];
}

interface RelatedGlossaryTerm {
  slug: string;
  term: string;
  transliteration: string | null;
  meaning: string;
  category: string;
}

interface RelatedSeriesItem {
  id: number;
  title: string;
  year: number | null;
  type: string;
  imageUrl: string | null;
  imageThumbUrl: string | null;
  imagePosition: string | null;
  overallRating: number | null;
  country: { name: string; code: string | null } | null;
}

interface GlossaryTermDetailProps {
  term: GlossaryTermInfo;
  relatedTerms: RelatedGlossaryTerm[];
  relatedSeries: RelatedSeriesItem[];
}

const COUNTRY_KEYS: Record<string, TranslationKey> = {
  thailand: 'glosario.countryThailand',
  korea: 'glosario.countryKorea',
  japan: 'glosario.countryJapan',
  china: 'glosario.countryChina',
  general: 'glosario.countryGeneral',
};

const CATEGORY_KEYS: Record<string, TranslationKey> = {
  honorifics: 'glosario.categoryHonorifics',
  relationships: 'glosario.categoryRelationships',
  genreConcepts: 'glosario.categoryGenreConcepts',
  university: 'glosario.categoryUniversity',
  fandom: 'glosario.categoryFandom',
};

export function GlossaryTermDetail({
  term,
  relatedTerms,
  relatedSeries,
}: GlossaryTermDetailProps) {
  const { t } = useLocale();
  const countryKey = COUNTRY_KEYS[term.country] ?? 'glosario.countryGeneral';
  const categoryKey =
    CATEGORY_KEYS[term.category] ?? 'glosario.categoryGenreConcepts';

  return (
    <div className="glossary-term-detail">
      <Link href="/glosario" className="glossary-term-detail__back">
        <ArrowLeftOutlined aria-hidden />
        <span>{t('glosario.backToGlossary')}</span>
      </Link>

      <article className="glossary-term-detail__article">
        <header className="glossary-term-detail__header">
          <div className="glossary-term-detail__badges">
            <Tag>{t(countryKey)}</Tag>
            <Tag color="blue">{t(categoryKey)}</Tag>
          </div>
          <div className="glossary-term-detail__title-row">
            <h1 className="glossary-term-detail__title">{term.term}</h1>
            {term.transliteration && (
              <span className="glossary-term-detail__transliteration">
                ({term.transliteration})
              </span>
            )}
          </div>
          {term.tags.length > 0 && (
            <div className="glossary-term-detail__tags">
              {term.tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.id}`}
                  className="glossary-term-detail__tag-link"
                >
                  <Tag>{tag.name}</Tag>
                </Link>
              ))}
            </div>
          )}
        </header>

        <div className="glossary-term-detail__meaning">
          <strong>{t('glosario.meaningLabel')}</strong> {term.meaning}
        </div>

        <p className="glossary-term-detail__context">{term.context}</p>

        {term.examples && (
          <div className="glossary-term-detail__callout">
            <BulbOutlined aria-hidden />
            <span>
              <strong>{t('glosario.examplesLabel')}</strong> {term.examples}
            </span>
          </div>
        )}

        {term.commonMistake && (
          <div className="glossary-term-detail__callout glossary-term-detail__callout--warning">
            <WarningOutlined aria-hidden />
            <span>
              <strong>{t('glosario.commonMistakeLabel')}</strong>{' '}
              {term.commonMistake}
            </span>
          </div>
        )}

        {(term.sourceName || term.sourceUrl) && (
          <div className="glossary-term-detail__source">
            <strong>{t('glosario.sourceLabel')}</strong>{' '}
            {term.sourceUrl ? (
              <a
                href={term.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {term.sourceName || term.sourceUrl}
              </a>
            ) : (
              term.sourceName
            )}
          </div>
        )}
      </article>

      {relatedSeries.length > 0 && (
        <section className="glossary-term-detail__section">
          <h2 className="glossary-term-detail__section-title">
            {t('glosario.relatedSeriesTitle')}
          </h2>
          <div className="glossary-term-detail__series-grid">
            {relatedSeries.map((serie) => {
              const image = cardImageUrl(serie);
              return (
                <MediaCard
                  key={serie.id}
                  href={getSeriesUrl(serie.id, serie.title)}
                  imageUrl={image}
                  imageAlt={serie.title}
                  unoptimizedImage={isDirectServedImageUrl(image)}
                  imagePosition={serie.imagePosition}
                  title={serie.title}
                  subtitle={
                    <span className="glossary-term-detail__meta">
                      {serie.country && (
                        <CountryFlag code={serie.country.code} size="small" />
                      )}
                      {[
                        serie.year ? String(serie.year) : null,
                        serie.country?.name,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  }
                  overlayTags={
                    serie.overallRating ? (
                      <Tag color="gold">{serie.overallRating.toFixed(1)}</Tag>
                    ) : undefined
                  }
                />
              );
            })}
          </div>
        </section>
      )}

      {relatedTerms.length > 0 && (
        <section className="glossary-term-detail__section">
          <h2 className="glossary-term-detail__section-title">
            {t('glosario.relatedTermsTitle')}
          </h2>
          <div className="glossary-term-detail__terms-grid">
            {relatedTerms.map((related) => (
              <Link
                key={related.slug}
                href={`/glosario/${related.slug}`}
                className="glossary-term-detail__related-card"
              >
                <div className="glossary-term-detail__related-head">
                  <strong>{related.term}</strong>
                  {related.transliteration && (
                    <span>({related.transliteration})</span>
                  )}
                </div>
                <p>{related.meaning}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
