import { loadLocaleMessages } from '@/i18n/messages';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import type { CollectionPage } from 'schema-dts';
import { getWatchableSeries } from '@/lib/database';
import { getAutoThumbnailUrl, type Platform } from '@/lib/embed-helpers';
import { getVerUrl } from '@/lib/slug';
import { VerPage } from '../VerPage';
import '../ver.css';

export async function generateMetadata(): Promise<Metadata> {
  const labels = (await loadLocaleMessages('es')).contentMetadata;
  return {
    title: labels.collectionTitle,
    description: labels.collectionDescription,
    alternates: { canonical: '/ver' },
    openGraph: {
      type: 'website',
      title: `${labels.collectionTitle} | MundoBL`,
      description: labels.collectionDescription,
      url: '/ver',
      siteName: 'MundoBL',
    },
  };
}

// Mismo criterio que /catalogo: getWatchableSeries trae el listado entero
// con sus relaciones en cada revalidacion. Ver el comentario de
// src/app/(app)/catalogo/(index)/page.tsx.
export const revalidate = 21600;

export default async function VerPageRoute() {
  const series = await getWatchableSeries();

  const items = series.map((s) => {
    // Fallback de thumbnail: si Series.imageUrl es null pero la serie tiene
    // episodes con embed de YouTube, derivamos img.youtube.com/vi/{id}/...
    // Cubre el caso "user-embed sin poster cargado".
    let imageUrl = s.imageUrl;
    // El auto-thumbnail de YouTube reemplaza al poster propio cuando no hay
    // uno cargado — en ese caso no hay miniatura nuestra que ofrecer.
    let imageThumbUrl: string | null = s.imageThumbUrl;
    if (!imageUrl) {
      const firstWithEmbed = s.seasons
        .flatMap((season) => season.episodes)
        .find((e) => e.embedPlatform && e.embedUrl);
      if (firstWithEmbed) {
        imageUrl = getAutoThumbnailUrl(
          firstWithEmbed.embedPlatform as Platform,
          firstWithEmbed.embedUrl as string
        );
        imageThumbUrl = null;
      }
    }

    return {
      id: s.id,
      title: s.title,
      year: s.year,
      type: s.type,
      imageUrl,
      imageThumbUrl,
      synopsis: s.contentRating === 'ADULT18' ? null : s.synopsis,
      catalogScope: s.catalogScope,
      origin: s.origin,
      // Aviso "puede estar bloqueada en tu region" ANTES de que hagan
      // click — snapshot manual via YouTube Data API, ver schema.prisma.
      geoRestrictedCore: s.geoRestrictedCore,
      // new Date(...).toISOString() (no .toISOString() directo): defensa
      // ante un futuro unstable_cache sobre getWatchableSeries, que
      // deserializa Date como string en un cache HIT (ver /catalogo).
      createdAt: new Date(s.createdAt).toISOString(),
      country: s.country
        ? { name: s.country.name, code: s.country.code }
        : null,
      linkedSeries: s.linkedSeries
        ? { id: s.linkedSeries.id, title: s.linkedSeries.title }
        : null,
      episodesWithEmbed: s.episodesWithEmbed,
      // Bloqueos por mercado. VerPage cuenta los reproducibles con el pais
      // real del visitante: si son menos que episodesWithEmbed, la serie
      // esta incompleta ahi (geo-bloqueo parcial, age-gate o videos
      // caidos) y /ver lo avisa en vez de dejar que se choque con el
      // reproductor.
      playability: s.playability,
      youtubeViews: s.youtubeViews,
      youtubeLikes: s.youtubeLikes,
      platforms: Array.from(
        new Set(
          s.seasons.flatMap(
            (season) =>
              season.episodes
                .map((e) => e.embedPlatform)
                .filter(Boolean) as string[]
          )
        )
      ),
      channels: Array.from(
        new Set(
          s.seasons.flatMap(
            (season) =>
              season.episodes
                .map((e) => e.embedChannelName)
                .filter(Boolean) as string[]
          )
        )
      ),
    };
  });

  return (
    <>
      <JsonLd<CollectionPage>
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: (await loadLocaleMessages('es')).contentMetadata
            .collectionTitle,
          description: (await loadLocaleMessages('es')).contentMetadata
            .collectionDescription,
          url: 'https://mundobl.com.ar/ver',
          isPartOf: {
            '@type': 'WebSite',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.slice(0, 20).map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `https://mundobl.com.ar${getVerUrl(s.id, s.title)}`,
              name: s.title,
            })),
          },
        }}
      />
      <div className="ver-page">
        <Breadcrumbs items={[{ name: 'Inicio', href: '/' }, { name: 'Ver' }]} />
        <VerPage items={items} />
      </div>
    </>
  );
}
