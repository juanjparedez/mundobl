import { ContentGate } from '@/components/content/ContentGate/ContentGate';
import { ContentNotice } from '@/components/content/ContentNotice/ContentNotice';
import { hasContentConsent } from '@/lib/content-consent';
import { adultMetadata } from '@/lib/content-metadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FloatButton } from 'antd';
import { ToolOutlined } from '@/lib/client-icons';
import { getSeriesById } from '@/lib/database';
import { getSeriesByIdCached } from '@/lib/detail-loaders';
import { stripPrivateNotes } from '@/lib/privacy';
import { auth } from '@/lib/auth';
import { SerieDetailClient } from './SerieDetailClient';
import { ContentTypeConfig, ContentTypeValue } from '@/types/content';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildWorkJsonLd } from '@/lib/seo-schema';
import type { Movie, TVSeries } from 'schema-dts';
import { getSeriesUrl } from '@/lib/slug';

interface SerieDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: SerieDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const serieId = parseInt(id, 10);
  if (isNaN(serieId)) return {};

  const serie = await getSeriesByIdCached(serieId);
  if (!serie) return {};

  if (serie.contentRating === 'ADULT18') return adultMetadata();
  const typeLabel =
    ContentTypeConfig[serie.type as ContentTypeValue]?.label ?? 'Serie';
  const year = serie.year ? ` (${serie.year})` : '';

  const synopsis = serie.synopsis
    ? serie.synopsis.slice(0, 160).replace(/\n/g, ' ')
    : `${typeLabel} BL. Descubre la ficha completa en MundoBL.`;

  return {
    title: `${serie.title}${year} | Reseña, Reparto y Episodios - ${typeLabel} BL`,
    description: synopsis,
    robots: { index: false, follow: true },
    alternates: {
      canonical: getSeriesUrl(serie.id, serie.title),
    },
    openGraph: {
      title: `${serie.title}${year}`,
      description: synopsis,
      url: getSeriesUrl(serie.id, serie.title),
      ...(serie.imageUrl && {
        images: [{ url: serie.imageUrl, alt: serie.title }],
      }),
    },
  };
}

export default async function SerieDetailPage({
  params,
}: SerieDetailPageProps) {
  const { id } = await params;
  const serieId = parseInt(id, 10);

  if (isNaN(serieId)) {
    notFound();
  }

  const session = await auth();
  // El userId se pasa al query para filtrar `viewStatus` al usuario actual
  // (evita exponer estados de otros usuarios — bug original del catalogo).
  const serieRaw = await getSeriesById(serieId, session?.user?.id ?? undefined);

  if (!serieRaw) {
    notFound();
  }

  if (serieRaw.contentRating === 'ADULT18' && !(await hasContentConsent()))
    return <ContentGate warnings={serieRaw.contentWarnings} />;

  const role = session?.user?.role;
  const isAdminOrMod = role === 'ADMIN' || role === 'MODERATOR';

  // Compuerta de notas privadas en el servidor: `SerieDetailClient` es un
  // client component y sus props viajan en el payload RSC aunque el bloque
  // no se renderice.
  const serie = stripPrivateNotes(serieRaw, role === 'ADMIN');

  const actors = serie.actors?.map((sa) => sa.actor.name) ?? [];
  const directors = serie.directors?.map((sd) => sd.director.name) ?? [];
  const genres = serie.genres?.map((g) => g.genre.name) ?? [];

  return (
    <>
      <ContentNotice
        rating={serie.contentRating}
        warnings={serie.contentWarnings}
      />
      <JsonLd<Movie | TVSeries>
        data={buildWorkJsonLd({
          type: serie.type,
          title: serie.title,
          originalTitle: serie.originalTitle,
          synopsis: serie.synopsis,
          imageUrl: serie.imageUrl,
          year: serie.year,
          countryName: serie.country?.name,
          actors,
          directors,
          genres,
          editorialRating: serie.overallRating,
          url: `https://mundobl.com.ar${getSeriesUrl(serie.id, serie.title)}`,
        })}
      />
      <SerieDetailClient serie={serie} />
      {/* FAB para entrar al workspace admin denso de esta serie.
       *  Solo visible para ADMIN/MODERATOR. La ruta /admin/series/[id]
       *  esta protegida por proxy.ts. */}
      {isAdminOrMod && (
        <Link href={`/admin/series/${serie.id}`} prefetch={false}>
          <FloatButton
            icon={<ToolOutlined />}
            type="primary"
            tooltip="Workspace admin"
            aria-label="Workspace admin"
            style={{ right: 24, bottom: 24, zIndex: 100 }}
          />
        </Link>
      )}
    </>
  );
}
