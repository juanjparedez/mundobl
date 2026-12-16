'use client';

import Link from 'next/link';
import { Button, Tag } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { EmptyState, MediaCard } from '@/components/design-system';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { CatalogLandingLinks } from '@/components/catalogo/CatalogLandingLinks/CatalogLandingLinks';
import type { CatalogLandingItem } from '@/lib/database';
import { cardImageUrl, isDirectServedImageUrl } from '@/lib/image-helpers';
import { getSeriesUrl, getVerUrl } from '@/lib/slug';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { interpolateMessage } from '@/lib/i18n-format';
import './CatalogLandingView.css';

interface CatalogLandingViewProps {
  h1: string;
  intro: string;
  catalogHref: string;
  countryCode?: string;
  linkTarget?: 'series' | 'ver';
  currentPath: string;
  items: CatalogLandingItem[];
}

export function CatalogLandingView({
  h1,
  intro,
  catalogHref,
  countryCode,
  linkTarget = 'series',
  currentPath,
  items,
}: CatalogLandingViewProps) {
  const { t } = useLocale();
  const countLabel =
    items.length === 1
      ? t('catalogLanding.titleCountSingular')
      : interpolateMessage(t('catalogLanding.titleCountPlural'), {
          n: String(items.length),
        });

  return (
    <div className="catalog-landing">
      <header className="catalog-landing__hero">
        <div className="catalog-landing__title-row">
          {countryCode && <CountryFlag code={countryCode} size="large" />}
          <h1 className="catalog-landing__title">{h1}</h1>
          <Tag color="blue">{countLabel}</Tag>
        </div>
        <p className="catalog-landing__intro">{intro}</p>
        <div className="catalog-landing__actions">
          <Link href={catalogHref}>
            <Button type="primary" icon={<FilterOutlined />}>
              {t('catalogLanding.exploreInCatalog')}
            </Button>
          </Link>
        </div>
      </header>

      {items.length === 0 ? (
        <EmptyState
          title={t('catalogLanding.emptyTitle')}
          description={t('catalogLanding.emptyDescription')}
          action={
            <Link href="/catalogo">
              <Button type="primary">
                {t('catalogLanding.viewFullCatalog')}
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="catalog-landing__grid">
          {items.map((item) => {
            const image = cardImageUrl(item);
            const href =
              linkTarget === 'ver'
                ? getVerUrl(item.id, item.title)
                : getSeriesUrl(item.id, item.title);
            return (
              <MediaCard
                key={item.id}
                href={href}
                imageUrl={image}
                imageAlt={item.title}
                unoptimizedImage={isDirectServedImageUrl(image)}
                imagePosition={item.imagePosition}
                title={item.title}
                subtitle={
                  <span className="catalog-landing__meta">
                    {item.countryCode && (
                      <CountryFlag code={item.countryCode} size="small" />
                    )}
                    {[item.year ? String(item.year) : null, item.countryName]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                }
                overlayTags={
                  item.overallRating ? (
                    <Tag color="gold">{item.overallRating.toFixed(1)}</Tag>
                  ) : undefined
                }
              />
            );
          })}
        </div>
      )}

      <CatalogLandingLinks currentPath={currentPath} />
    </div>
  );
}
