'use client';

import Link from 'next/link';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { COLLECTION_LANDINGS, COUNTRY_LANDINGS } from '@/lib/catalog-landings';
import { useLocale } from '@/lib/providers/LocaleProvider';
import './CatalogLandingLinks.css';

interface CatalogLandingLinksProps {
  currentPath?: string;
}

export function CatalogLandingLinks({ currentPath }: CatalogLandingLinksProps) {
  const { t } = useLocale();

  return (
    <section
      className="catalog-landing-links"
      aria-label={t('catalogLanding.exploreCollections')}
    >
      <div className="catalog-landing-links__group">
        <h2 className="catalog-landing-links__heading">
          {t('catalogLanding.exploreByCountry')}
        </h2>
        <div className="catalog-landing-links__list">
          {COUNTRY_LANDINGS.map((country) => {
            const href = `/catalogo/pais/${country.slug}`;
            const isActive = currentPath === href;
            return (
              <Link
                key={country.slug}
                href={href}
                prefetch={false}
                className={`catalog-landing-links__pill${
                  isActive ? ' catalog-landing-links__pill--active' : ''
                }`}
              >
                <CountryFlag code={country.code} size="small" />
                <span>{country.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="catalog-landing-links__group">
        <h2 className="catalog-landing-links__heading">
          {t('catalogLanding.exploreCollections')}
        </h2>
        <div className="catalog-landing-links__list">
          {COLLECTION_LANDINGS.map((col) => {
            const href = `/catalogo/coleccion/${col.slug}`;
            const isActive = currentPath === href;
            return (
              <Link
                key={col.slug}
                href={href}
                prefetch={false}
                className={`catalog-landing-links__pill${
                  isActive ? ' catalog-landing-links__pill--active' : ''
                }`}
              >
                <span>{col.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
