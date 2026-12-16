import type { Movie, TVSeries, WithContext } from 'schema-dts';
import { ContentType } from '@/types/content';

export interface WorkJsonLdInput {
  type?: string | null;
  title: string;
  originalTitle?: string | null;
  synopsis?: string | null;
  imageUrl?: string | null;
  year?: number | null;
  countryName?: string | null;
  languageName?: string | null;
  productionCompanyName?: string | null;
  numberOfSeasons?: number;
  numberOfEpisodes?: number;
  actors?: string[];
  directors?: string[];
  genres?: string[];
  tags?: string[];
  communityRating?: { ratingValue: number; ratingCount: number } | null;
  editorialRating?: number | null;
  url: string;
  watchActionUrl?: string;
}

/**
 * Construye JSON-LD Schema.org (`Movie` para peliculas/cortos o `TVSeries`
 * para series/especiales/anime/reality), separando los votos reales de la
 * comunidad (`AggregateRating`) del puntaje editorial (`Review`).
 */
export function buildWorkJsonLd(
  input: WorkJsonLdInput
): WithContext<Movie | TVSeries> {
  const isMovie =
    input.type === ContentType.PELICULA || input.type === ContentType.CORTO;

  const base = {
    '@context': 'https://schema.org' as const,
    name: input.title,
    ...(input.originalTitle && { alternateName: input.originalTitle }),
    ...(input.synopsis && { description: input.synopsis }),
    ...(input.imageUrl && { image: input.imageUrl }),
    ...(input.year && { datePublished: String(input.year) }),
    ...(input.countryName && {
      countryOfOrigin: {
        '@type': 'Country' as const,
        name: input.countryName,
      },
    }),
    ...(input.languageName && { inLanguage: input.languageName }),
    ...(input.productionCompanyName && {
      productionCompany: {
        '@type': 'Organization' as const,
        name: input.productionCompanyName,
      },
    }),
    ...(input.actors &&
      input.actors.length > 0 && {
        actor: input.actors.map((name) => ({
          '@type': 'Person' as const,
          name,
        })),
      }),
    ...(input.directors &&
      input.directors.length > 0 && {
        director: input.directors.map((name) => ({
          '@type': 'Person' as const,
          name,
        })),
      }),
    ...(input.genres && input.genres.length > 0 && { genre: input.genres }),
    ...(input.tags &&
      input.tags.length > 0 && { keywords: input.tags.join(', ') }),
    ...(input.communityRating &&
      input.communityRating.ratingCount > 0 && {
        aggregateRating: {
          '@type': 'AggregateRating' as const,
          ratingValue: input.communityRating.ratingValue,
          bestRating: 10,
          worstRating: 1,
          ratingCount: input.communityRating.ratingCount,
        },
      }),
    ...(input.editorialRating &&
      input.editorialRating > 0 && {
        review: {
          '@type': 'Review' as const,
          author: { '@type': 'Organization' as const, name: 'MundoBL' },
          reviewRating: {
            '@type': 'Rating' as const,
            ratingValue: input.editorialRating,
            bestRating: 10,
            worstRating: 1,
          },
        },
      }),
    ...(input.watchActionUrl && {
      potentialAction: {
        '@type': 'WatchAction' as const,
        target: input.watchActionUrl,
      },
    }),
    url: input.url,
  };

  if (isMovie) {
    return {
      ...base,
      '@type': 'Movie',
    };
  }

  return {
    ...base,
    '@type': 'TVSeries',
    ...(input.numberOfSeasons &&
      input.numberOfSeasons > 0 && {
        numberOfSeasons: input.numberOfSeasons,
      }),
    ...(input.numberOfEpisodes &&
      input.numberOfEpisodes > 0 && {
        numberOfEpisodes: input.numberOfEpisodes,
      }),
  };
}
