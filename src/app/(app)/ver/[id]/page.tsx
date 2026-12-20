import {
  adultMetadata,
  metaDescription,
  socialMetadata,
} from '@/lib/content-metadata';
import { channelDisplayName } from '@/lib/embed-helpers';
import { interpolateMessage } from '@/lib/i18n-format';
import { countChapters } from '@/lib/tracking-core';
import { isWatchableEpisode } from '@/lib/watchable';
import { loadLocaleMessages } from '@/i18n/messages';
import type { Metadata } from 'next';
import { getVerUrl, parseIdFromSlug } from '@/lib/slug';
import { getWatchableSeriesByIdCached } from '@/lib/detail-loaders';
import { VerSerieView } from './VerSerieView/VerSerieView';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Igual que /series/[id]: el contenido (embeds de los episodios) solo cambia
// cuando lo edita un admin/colaborador, y esas rutas ya invalidan esta ficha
// por URL. A 120s, las ~650 paginas se regeneraban cada 2 minutos mientras
// hubiera crawl — por lejos el mayor generador de ISR writes del proyecto.
// Los titulos +18 no se renderizan aca: redirigen a ./adultos, que es dinamica.
export const revalidate = 604800;
// Sin generateStaticParams, Next renderiza esta ruta en cada visita aunque
// tenga revalidate. Con la lista vacia, la primera visita la genera y las
// siguientes salen de la cache hasta el proximo revalidate.
export function generateStaticParams(): { id: string }[] {
  return [];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const seriesId = parseIdFromSlug(id);
  if (isNaN(seriesId)) return {};
  const serie = await getWatchableSeriesByIdCached(seriesId);
  // Que exista y tenga algo para ver ya lo chequeo el layout.
  if (!serie) return {};
  if (serie.contentRating === 'ADULT18') return adultMetadata();
  const labels = (await loadLocaleMessages('es')).contentMetadata;

  // Los mismos capítulos que cuenta la página: sin trailers y con las partes
  // agrupadas.
  const seasons = serie.seasons
    .map((s) => ({
      seasonNumber: s.seasonNumber,
      episodes: s.episodes.filter(isWatchableEpisode),
    }))
    .filter((s) => s.episodes.length > 0);
  const count = countChapters(seasons);
  const channel = mostFrequent(
    seasons.flatMap((s) =>
      s.episodes.map((e) => channelDisplayName(e.embedChannelName))
    )
  );

  const name = `${serie.title}${serie.year ? ` (${serie.year})` : ''}`;
  const source = channel
    ? interpolateMessage(labels.watchSourceChannel, { channel })
    : labels.watchSourceGeneric;
  const many = count > 1;
  const title = interpolateMessage(
    many ? labels.watchPageTitle : labels.watchPageTitleSingle,
    { title: name, count }
  );
  const lead = interpolateMessage(
    many ? labels.watchPageLead : labels.watchPageLeadSingle,
    { title: serie.title, count, source }
  );
  const description =
    metaDescription(`${lead} ${serie.synopsis ?? ''}`) ?? lead;

  const canonicalUrl = getVerUrl(serie.id, serie.title);

  const keywords = [serie.title, serie.originalTitle].filter(
    Boolean
  ) as string[];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: canonicalUrl },
    ...socialMetadata({
      title,
      description,
      path: canonicalUrl,
      image: serie.imageUrl,
      imageAlt: serie.title,
      type: 'video.tv_show',
    }),
  };
}

/** El valor que más se repite, ignorando los vacíos. */
function mostFrequent(values: string[]): string | null {
  const counts = new Map<string, number>();
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best: string | null = null;
  let bestCount = 0;
  for (const [v, n] of counts) {
    if (n > bestCount) {
      best = v;
      bestCount = n;
    }
  }
  return best;
}

export default async function VerSeriePage({ params }: PageProps) {
  const { id } = await params;
  return <VerSerieView seriesId={parseIdFromSlug(id)} />;
}
