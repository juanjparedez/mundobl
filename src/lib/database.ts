import { createManySkippingDuplicates } from './create-many';
import {
  D1_LIST_CHUNK,
  chunkByWeight,
  countInChunks,
  findInChunks,
} from './d1-lists';
import { sqliteDate } from './d1';
import { LISTED_WATCH_LINK_WHERE } from './official-channels';
import {
  toPlatformAdmin,
  toPlatformInfo,
  type StreamingPlatformAdmin,
  type StreamingPlatformInfo,
  type StreamingPlatformInput,
} from './streaming-platforms';
import {
  caseVariants,
  findSameTextCandidates,
  pickSameText,
  sameTextCandidates,
} from './text-match';
import {
  deleteEpisodeIfUntracked,
  deleteSeasonsIfUntracked,
  deleteSeriesIfUntracked,
} from './tracking-preservation';
import {
  COMMUNITY,
  COMMUNITY_MEMBER,
  FAVORITE_MEMBER,
} from './statistics-scope';
import { createSupportRepository } from './support-repository';
import { createTeamTaskRepository } from './team-tasks/task-repository';
import type { WatchDateTarget } from './watch-date';
import { createCommunityLibraryRepository } from './community-library-repository';
import { createCommunityModerationRepository } from './community-moderation-repository';
import { createCommunityConversationsRepository } from './community-conversations-repository';
import { createCommunityBackupRepository } from './community-backup-repository';
import { CommunityError, communityExcerpt } from './community-input';
import { formatPublicName } from './user-display';
import type {
  CommunityFilter,
  CommunityTopicInput,
  CommunityTopicItem,
  CommunityTopicDetail,
} from '@/types/community';
import { cardImageUrl } from './image-helpers';
import {
  scoreRecommendations,
  type RecommendationFeatures,
  type RecommendationSeed,
  type RecommendedSeriesCard,
  type UserRecommendations,
} from './recommendations';
import {
  aggregateInsights,
  insightsRange,
  type InsightsPeriod,
  type InsightSeries,
} from './tracking-insights';
import { countWatchedChapters, groupIntoChapters } from './tracking-core';
import {
  computeWatchingProgress,
  mergeLinkedAportes,
  readWatchingPreferences,
  type WatchingItem,
  type WatchingPreferences,
  type WatchingProgress,
} from './watching-collection';
import {
  parseInitialPreferences,
  applyPreferenceChange,
  type WatchingPreferenceChange,
} from './watching-preferences';
/**
 * Database helper functions for MundoBL
 *
 * Este archivo proporciona funciones helpers para acceso fácil y type-safe
 * a la base de datos usando Prisma.
 */

import { unstable_cache } from 'next/cache';
import { Prisma } from '@prisma/client';
import { inSequence, prisma, type AppTransactionClient } from './prisma-client';
import { withLease } from './lease';
import { mapWithConcurrency } from './concurrency';
import {
  playableCountIn,
  summarizeChapterPlayability,
  summarizePlayability,
} from './availability';
import { airingSeriesWhere } from './airing-schedule';
import { normalizeBasedOn, type BasedOnEntry } from './based-on';
import { planTrackingBackup, trackingBackupKey } from './tracking-backup';
import {
  planTrackingHistoryImport,
  type TrackingHistoryPage,
} from './tracking-history';
import { getContentUrl } from './slug';
import {
  contributionNames,
  resolveContributionMetadata,
  type ContributionMetadataInput,
  type ContributionMetadataKind,
} from './contribution-metadata';
import {
  HAS_WATCHABLE_EPISODE,
  WATCHABLE_EPISODE_WHERE,
  isTrailerLength,
  isWatchableEpisode,
} from './watchable';
import { getAutoThumbnailUrl, type Platform } from './embed-helpers';
import type {
  CollectionLandingDef,
  CountryLandingDef,
} from './catalog-landings';

export { prisma, inSequence };
export type { AppPrismaClient, AppTransactionClient } from './prisma-client';

/** Hidden editorial blocks are readable only by an authorized editor. */
export async function getReadableSeriesInfoBlocks(
  seriesId: number,
  viewer?: { userId: string; role: import('@prisma/client').Role }
) {
  const editor = viewer?.role === 'ADMIN' || viewer?.role === 'MODERATOR';
  const readable: Prisma.SeriesWhereInput = editor
    ? {}
    : {
        OR: [
          { visibility: 'VISIBLE' },
          ...(viewer?.role === 'COLLABORATOR'
            ? [
                {
                  origin: 'USER_EMBED' as const,
                  catalogScope: 'WATCHABLE_ONLY' as const,
                  submittedById: viewer.userId,
                },
              ]
            : []),
        ],
      };
  return prisma.seriesInfoBlock.findMany({
    where: { seriesId, series: readable },
    orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
  });
}

export async function searchContributionMetadata(
  kind: ContributionMetadataKind,
  search: string
) {
  const args = {
    where: { name: { contains: search.trim() } },
    select: { name: true },
    orderBy: [{ name: 'asc' as const }, { id: 'asc' as const }],
    take: 30,
  };
  const queries = {
    actors: () => prisma.actor.findMany(args),
    tags: () => prisma.tag.findMany(args),
    genres: () => prisma.genre.findMany(args),
    productionCompanies: () => prisma.productionCompany.findMany(args),
    languages: () => prisma.language.findMany(args),
  };
  return (await queries[kind]()).map((row) => row.name);
}

/** Read-only resolution. Unknown or ambiguous names cannot mutate shared entities. */
export async function getContributionMetadata(
  input: ContributionMetadataInput,
  client: AppTransactionClient = prisma
) {
  // Candidatos por nombre sin mirar mayusculas; resolveContributionMetadata
  // elige el igual (y marca como ambiguo si hay mas de uno).
  const select = { id: true, name: true } as const;
  const named = (names: (string | null | undefined)[]) =>
    contributionNames(names);
  const [countries, productionCompanies, languages, actors, tags, genres] =
    await Promise.all([
      input.countryCode?.trim()
        ? client.country.findMany({
            where: { code: { in: caseVariants(input.countryCode.trim()) } },
            select: { id: true, code: true },
          })
        : Promise.resolve([]),
      findSameTextCandidates(
        'name',
        named([input.productionCompanyName]),
        (where) => client.productionCompany.findMany({ where, select })
      ),
      findSameTextCandidates(
        'name',
        named([
          input.originalLanguageName,
          ...(input.dubbingLanguageNames ?? []),
        ]),
        (where) => client.language.findMany({ where, select })
      ),
      findSameTextCandidates('name', named(input.actorNames ?? []), (where) =>
        client.actor.findMany({ where, select })
      ),
      findSameTextCandidates('name', named(input.tagNames ?? []), (where) =>
        client.tag.findMany({ where, select })
      ),
      findSameTextCandidates('name', named(input.genreNames ?? []), (where) =>
        client.genre.findMany({ where, select })
      ),
    ]);
  return resolveContributionMetadata(input, {
    countries,
    productionCompanies,
    languages,
    actors,
    tags,
    genres,
  });
}

/** Restore only this account's tracking and private diary, without changing catalog data. */
export async function restoreTrackingBackup(
  userId: string,
  payload: Record<string, unknown>,
  dryRun: boolean
) {
  return inSequence(async (tx) => {
    const [
      series,
      seasons,
      episodes,
      statuses,
      seriesNotes,
      episodeNotes,
      historyIds,
    ] = await Promise.all([
      tx.series.findMany({ select: { id: true } }),
      tx.season.findMany({ select: { id: true } }),
      tx.episode.findMany({ select: { id: true } }),
      tx.viewStatus.findMany({
        where: { userId },
        select: { seriesId: true, seasonId: true, episodeId: true },
      }),
      tx.seriesNote.findMany({
        where: { userId },
        select: { seriesId: true },
      }),
      tx.episodeNote.findMany({
        where: { userId },
        select: { episodeId: true },
      }),
      tx.trackingEvent.findMany({ where: { userId }, select: { id: true } }),
    ]);
    const references = {
      seriesId: new Set(series.map((item) => item.id)),
      seasonId: new Set(seasons.map((item) => item.id)),
      episodeId: new Set(episodes.map((item) => item.id)),
    };
    const history = planTrackingHistoryImport(
      payload.trackingEvents,
      userId,
      references,
      new Set(historyIds.map((item) => item.id))
    );
    const plan = planTrackingBackup(payload, userId, references, {
      viewStatuses: new Set(statuses.map(trackingBackupKey)),
      seriesNotes: new Set(seriesNotes.map(trackingBackupKey)),
      episodeNotes: new Set(episodeNotes.map(trackingBackupKey)),
    });
    const imported: Record<string, number> = {
      viewStatuses: plan.viewStatuses.length,
      seriesNotes: plan.seriesNotes.length,
      episodeNotes: plan.episodeNotes.length,
      ...(history.supplied ? { trackingEvents: history.rows.length } : {}),
    };
    const write = async () => {
      if (plan.viewStatuses.length)
        imported.viewStatuses = (
          await createManySkippingDuplicates(plan.viewStatuses, (rows) =>
            tx.viewStatus.createMany({ data: rows })
          )
        ).count;
      if (plan.seriesNotes.length)
        imported.seriesNotes = (
          await createManySkippingDuplicates(plan.seriesNotes, (rows) =>
            tx.seriesNote.createMany({ data: rows })
          )
        ).count;
      if (plan.episodeNotes.length)
        imported.episodeNotes = (
          await createManySkippingDuplicates(plan.episodeNotes, (rows) =>
            tx.episodeNote.createMany({ data: rows })
          )
        ).count;
      if (history.rows.length) {
        imported.trackingEvents = (
          await createManySkippingDuplicates(history.rows, (rows) =>
            tx.trackingEvent.createMany({ data: rows })
          )
        ).count;
        history.skipped += history.rows.length - imported.trackingEvents;
      }
      // A concurrent import may already have inserted records since planning.
      for (const section of [
        'viewStatuses',
        'seriesNotes',
        'episodeNotes',
      ] as const) {
        plan.skipped[section] += plan[section].length - imported[section];
      }
    };
    if (!dryRun) {
      // Replaying a history must not manufacture extra events from its state
      // snapshot: while this lease exists the ViewStatus trigger records nothing.
      if (history.supplied)
        await withLease(`tracking-restore:${userId}`, write, { ttlMs: 60_000 });
      else await write();
    }
    const preferenceErrors: string[] = [];
    const preferenceMissing: {
      section: string;
      reason: string;
      ref: number;
    }[] = [];
    let preferencesSkipped = 0;
    const preferencesSupplied =
      payload.watchingPreferences !== undefined &&
      payload.watchingPreferences !== null;
    if (preferencesSupplied) {
      imported.watchingPreferences = 0;
      const preferences = parseInitialPreferences(payload.watchingPreferences);
      if (!preferences) {
        preferenceErrors.push('watchingPreferences: invalid preferences');
        preferencesSkipped = 1;
      } else {
        const existing = await tx.user.findUniqueOrThrow({
          where: { id: userId },
          select: { watchingPreferences: true },
        });
        if (existing.watchingPreferences !== null) preferencesSkipped = 1;
        else {
          const library = new Set(
            [...statuses, ...plan.viewStatuses].flatMap((row) =>
              row.seriesId == null ? [] : [row.seriesId]
            )
          );
          preferences.pinned = preferences.pinned.filter((id) => {
            if (library.has(id)) return true;
            preferenceMissing.push({
              section: 'watchingPreferences',
              reason: 'series-not-in-library',
              ref: id,
            });
            return false;
          });
          imported.watchingPreferences = dryRun
            ? 1
            : (
                await tx.user.updateMany({
                  where: {
                    id: userId,
                    watchingPreferences: { equals: Prisma.DbNull },
                  },
                  data: { watchingPreferences: { ...preferences } },
                })
              ).count;
          preferencesSkipped = 1 - imported.watchingPreferences;
        }
      }
    }
    return {
      imported,
      skipped: {
        ...plan.skipped,
        ...(preferencesSupplied
          ? { watchingPreferences: preferencesSkipped }
          : {}),
        ...(history.supplied ? { trackingEvents: history.skipped } : {}),
      },
      missingRefs: [
        ...plan.missingRefs,
        ...history.missingRefs,
        ...preferenceMissing,
      ],
      errors: [...plan.errors, ...history.errors, ...preferenceErrors],
    };
  });
}

export async function getTrackingHistory(
  userId: string,
  search: string,
  cursor?: { id: string; recordedAt: Date }
): Promise<TrackingHistoryPage> {
  const seriesSelect = {
    id: true,
    title: true,
    imageUrl: true,
    imageThumbUrl: true,
    origin: true,
    catalogScope: true,
  } as const;
  const title = { contains: search };
  const rows = await prisma.trackingEvent.findMany({
    where: {
      userId,
      AND: [
        ...(search
          ? [
              {
                OR: [
                  { series: { title } },
                  { season: { series: { title } } },
                  { episode: { season: { series: { title } } } },
                ],
              },
            ]
          : []),
        ...(cursor
          ? [
              {
                OR: [
                  { recordedAt: { lt: cursor.recordedAt } },
                  { recordedAt: cursor.recordedAt, id: { lt: cursor.id } },
                ],
              },
            ]
          : []),
      ],
    },
    orderBy: [{ recordedAt: 'desc' }, { id: 'desc' }],
    take: 21,
    select: {
      id: true,
      kind: true,
      status: true,
      previousStatus: true,
      watchedDate: true,
      previousWatchedDate: true,
      recordedAt: true,
      series: { select: seriesSelect },
      season: {
        select: { seasonNumber: true, series: { select: seriesSelect } },
      },
      episode: {
        select: {
          id: true,
          seasonId: true,
          episodeNumber: true,
          season: {
            select: { seasonNumber: true, series: { select: seriesSelect } },
          },
        },
      },
    },
  });
  const page = rows.slice(0, 20);
  const last = page.at(-1);
  const seasonIds = [
    ...new Set(
      page.flatMap((row) => (row.episode ? [row.episode.seasonId] : []))
    ),
  ];
  const seasons = seasonIds.length
    ? await prisma.season.findMany({
        where: { id: { in: seasonIds } },
        select: {
          seasonNumber: true,
          episodes: { select: { id: true, episodeNumber: true, title: true } },
        },
      })
    : [];
  const chapterTargets = new Map<
    number,
    { episodeId: number; chapterNumber: number; part: number; parts: number }
  >();
  for (const season of seasons) {
    const { chapters } = groupIntoChapters(
      season.episodes.map((episode) => ({
        ...episode,
        seasonNumber: season.seasonNumber,
      }))
    );
    for (const chapter of chapters) {
      chapter.episodes.forEach((episode, index) => {
        chapterTargets.set(episode.id, {
          episodeId: chapter.episodes[0].id,
          chapterNumber: chapter.number,
          part: index + 1,
          parts: chapter.episodes.length,
        });
      });
    }
  }
  return {
    items: page.map((row) => {
      const series =
        row.series ?? row.season?.series ?? row.episode?.season.series;
      if (!series) throw new Error('Tracking history has no target');
      return {
        id: row.id,
        kind: row.kind,
        status: row.status,
        previousStatus: row.previousStatus,
        watchedDate: row.watchedDate?.toISOString() ?? null,
        previousWatchedDate: row.previousWatchedDate?.toISOString() ?? null,
        recordedAt: row.recordedAt.toISOString(),
        seriesTitle: series.title,
        imageUrl: cardImageUrl(series),
        href: getContentUrl(series),
        seasonNumber:
          row.season?.seasonNumber ?? row.episode?.season.seasonNumber ?? null,
        episodeNumber: row.episode?.episodeNumber ?? null,
        chapterTarget: row.episode
          ? (chapterTargets.get(row.episode.id) ?? null)
          : null,
      };
    }),
    nextCursor:
      rows.length > 20 && last
        ? { id: last.id, recordedAt: last.recordedAt.toISOString() }
        : null,
  };
}

export async function clearTrackingHistory(userId: string) {
  return prisma.trackingEvent.deleteMany({ where: { userId } });
}

// ============================================
// GLOSARIO CULTURAL
// ============================================

/** Terminos editoriales visibles en las superficies publicas del glosario. */
export async function getPublishedGlossaryTerms() {
  return prisma.glossaryTerm.findMany({
    where: { status: 'PUBLISHED' },
    select: {
      id: true,
      slug: true,
      term: true,
      transliteration: true,
      country: true,
      category: true,
      meaning: true,
      context: true,
      commonMistake: true,
      examples: true,
      sourceName: true,
      sourceUrl: true,
      tags: {
        select: { tag: { select: { id: true, name: true } } },
      },
    },
    orderBy: [{ country: 'asc' }, { term: 'asc' }],
  });
}

// ============================================
// SERIES
// ============================================

/** Public catalog projection: never fetch biographies, private notes or synopsis for every card. */
export async function getCatalogSeries() {
  return prisma.series.findMany({
    where: {
      catalogScope: 'PERSONAL',
      origin: 'CURATED',
      visibility: 'VISIBLE',
    },
    select: {
      id: true,
      title: true,
      type: true,
      format: true,
      year: true,
      overallRating: true,
      imageUrl: true,
      imageThumbUrl: true,
      imagePosition: true,
      featured: true,
      featuredOrder: true,
      universeId: true,
      isUniverseMain: true,
      createdAt: true,
      country: { select: { name: true, code: true } },
      universe: { select: { name: true } },
      seasons: { select: { episodeCount: true } },
      tags: { select: { tag: { select: { id: true, name: true } } } },
    },
    orderBy: { title: 'asc' },
  });
}

/** Same public boundary as the catalog; adult synopsis remains behind its detail gate. */
export async function getCatalogSynopsis(id: number) {
  const series = await prisma.series.findFirst({
    where: {
      id,
      catalogScope: 'PERSONAL',
      origin: 'CURATED',
      visibility: 'VISIBLE',
    },
    select: { synopsis: true, contentRating: true },
  });
  return series
    ? { synopsis: series.contentRating === 'ADULT18' ? null : series.synopsis }
    : null;
}

/**
 * Obtener todas las series con información básica.
 *
 * Si se proporciona `userId`, incluye el `ViewStatus` filtrado por ese
 * usuario para que `/catalogo` muestre los badges (Visto/Viendo/etc.)
 * del usuario actual. Sin `userId`, NO se incluye `viewStatus` para
 * evitar que el cache global filtre datos de otro usuario.
 */
export async function getAllSeries(options?: {
  visibility?: 'VISIBLE' | 'HIDDEN';
  scope?: 'PERSONAL' | 'WATCHABLE_ONLY' | 'ALL';
  origin?: 'CURATED' | 'USER_EMBED' | 'ALL';
  userId?: string;
  /**
   * Omite los campos de texto largo que un LISTADO no muestra. `synopsis`
   * NO entra: la usa el Quick Preview de /catalogo sin volver a pedir nada.
   * Medido el 2026-09-09 sobre las 612 series del catalogo: el JSON pesa
   * ~1 MB y `observations` son 71 kB de eso, que viajan de Supabase a
   * Vercel en cada revalidacion sin que nadie los lea.
   */
  omitLongText?: boolean;
}) {
  const scope = options?.scope ?? 'ALL';
  const origin = options?.origin ?? 'ALL';
  const userId = options?.userId;
  const where: { catalogScope?: string; origin?: string; visibility?: string } =
    {};
  if (options?.visibility) where.visibility = options.visibility;
  if (scope !== 'ALL') where.catalogScope = scope;
  if (origin !== 'ALL') where.origin = origin;
  return await prisma.series.findMany({
    where: Object.keys(where).length === 0 ? undefined : where,
    ...(options?.omitLongText
      ? { omit: { observations: true, review: true } }
      : {}),
    include: {
      country: true,
      universe: true,
      seasons: {
        select: {
          id: true,
          seasonNumber: true,
          episodeCount: true,
        },
      },
      viewStatus: userId
        ? {
            select: { status: true },
            where: { userId },
            take: 1,
          }
        : {
            select: { status: true },
            where: { userId: '__none__' },
            take: 0,
          },
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
      genres: {
        select: {
          genre: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      title: 'asc',
    },
  });
}

/**
 * Series mirables: las que tienen al menos un episodio con embedUrl.
 * Incluye CURATED (PERSONAL + WATCHABLE_ONLY) y USER_EMBED, pero solo
 * las que tienen visibility='VISIBLE'. Usado por /ver.
 *
 * No depende del pais del visitante: /ver es ISR y el HTML es el mismo
 * para todos. `playability` resume los bloqueos por mercado y el cliente
 * cuenta los reproducibles con el pais real (`playableCountIn`). Filtrar
 * el listado por region tampoco se decide aca, sino en la vista.
 */
export async function getWatchableSeries() {
  const where = {
    visibility: 'VISIBLE',
    // Un trailer tiene embedUrl como cualquier episodio: sin el filtro
    // de duracion, una serie cuyo unico "capitulo" es el trailer entra
    // igual a /ver. Ver src/lib/watchable.ts.
    ...HAS_WATCHABLE_EPISODE,
  } satisfies Prisma.SeriesWhereInput;

  // Prisma trae temporadas y episodios con `IN (ids)`, y como esos include
  // tienen orderBy/where no los parte: con mas de ~95 series o temporadas
  // D1 rechaza la consulta (P2029) y /ver no abre. Se piden por tandas que
  // limitan las series y las temporadas que arrastran. Ver d1-lists.ts.
  const heads = await prisma.series.findMany({
    where,
    select: { id: true, _count: { select: { seasons: true } } },
    orderBy: { title: 'asc' },
  });
  const position = new Map(heads.map((head, index) => [head.id, index]));
  const chunks = chunkByWeight(heads, (head) => head._count.seasons);
  const series: Awaited<ReturnType<typeof findWatchableSeriesIn>> = [];
  for (const chunk of chunks)
    series.push(...(await findWatchableSeriesIn(where, chunk)));
  // Orden de `heads` (titulo), no el de cada tanda.
  series.sort((a, b) => (position.get(a.id) ?? 0) - (position.get(b.id) ?? 0));

  return series.map((s) => {
    const chapters = s.seasons.flatMap(
      ({ seasonNumber, episodes }) =>
        groupIntoChapters(
          episodes.map((episode) => ({ ...episode, seasonNumber }))
        ).chapters
    );
    const episodesWithEmbed = chapters.length;
    const playability = summarizeChapterPlayability(chapters);
    // Suma de los contadores publicos de YouTube de los episodios mirables.
    let youtubeViews = 0;
    let youtubeLikes = 0;
    for (const season of s.seasons) {
      for (const e of season.episodes) {
        if (e.embedPlatform !== 'YouTube') continue;
        youtubeViews += e.youtubeViewCount ?? 0;
        youtubeLikes += e.youtubeLikeCount ?? 0;
      }
    }
    return {
      ...s,
      episodesWithEmbed,
      totalEpisodes: episodesWithEmbed,
      playability,
      youtubeViews,
      youtubeLikes,
    };
  });
}

/** Una tanda de getWatchableSeries: las series de `chunk`, con todo lo que
 *  muestra /ver. */
function findWatchableSeriesIn(
  where: Prisma.SeriesWhereInput,
  chunk: readonly { id: number }[]
) {
  return prisma.series.findMany({
    where: { ...where, id: { in: chunk.map((head) => head.id) } },
    include: {
      country: true,
      universe: true,
      submittedBy: {
        select: { id: true, name: true, nickname: true },
      },
      seasons: {
        select: {
          id: true,
          seasonNumber: true,
          title: true,
          episodes: {
            where: WATCHABLE_EPISODE_WHERE,
            select: {
              id: true,
              episodeNumber: true,
              title: true,
              embedPlatform: true,
              embedChannelName: true,
              embedUrl: true,
              playback: true,
              playbackBlockedMarkets: true,
              youtubeViewCount: true,
              youtubeLikeCount: true,
            },
            orderBy: { episodeNumber: 'asc' },
          },
        },
        orderBy: { seasonNumber: 'asc' },
      },
      tags: {
        select: { tag: { select: { id: true, name: true } } },
      },
      linkedSeries: {
        select: { id: true, title: true, imageUrl: true },
      },
    },
  });
}

// ===== PARRILLA SEMANAL DE EMISION =====

export interface AiringScheduleRow {
  id: number;
  title: string;
  imageUrl: string | null;
  imageThumbUrl: string | null;
  imagePosition: string | null;
  year: number | null;
  type: string;
  /** Nunca null: la query filtra `airDays: { not: null }`. */
  airDays: string;
  country: { name: string; code: string | null } | null;
}

/**
 * Parrilla semanal de emision para la landing y /estrenos: que series salen cada
 * dia de la semana.
 *
 * Lado del corte: CATALOGO CURADO. `origin='CURATED'` + `catalogScope='PERSONAL'`
 * explicitos, igual que `latestSeries` de la landing y el shard 1 del sitemap.
 * Ningun aporte USER_EMBED puede entrar aca.
 *
 * Por que `Series.airDays` y NO `Episode.airDate` (medido el 2026-09-12 en prod):
 * `airDate` es el `publishedAt` de YouTube, o sea un archivo historico de subidas
 * (2022 -> 398 episodios, 2023 -> 315, 2024 -> 201). En los ultimos 7 dias tiene 2
 * filas y en los ultimos 90 tiene 41, TODAS de una sola serie que ademas es
 * USER_EMBED + WATCHABLE_ONLY. Una parrilla por fecha mostraria eso y habria
 * filtrado un aporte de usuario al catalogo curado. `airDays`, en cambio, esta
 * cargado en las 40 series de 2026 y las 40 son CURATED + PERSONAL.
 *
 * La ventana de `AIRING_WINDOW_WEEKS` es lo que evita publicar un horario falso:
 * ver el comentario de esa constante en src/lib/airing-schedule.ts.
 *
 * Payload podado a proposito (egress de Supabase): 9 campos, sin synopsis, review,
 * seasons, tags ni genres. ~38 filas = ~8 KB. Sin indice nuevo: la tabla tiene ~640
 * filas y el planner la recorre entera igual.
 */
export async function getAiringSchedule(): Promise<AiringScheduleRow[]> {
  const rows = await prisma.series.findMany({
    where: {
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
      ...airingSeriesWhere(),
    },
    select: {
      id: true,
      title: true,
      imageUrl: true,
      imageThumbUrl: true,
      imagePosition: true,
      year: true,
      type: true,
      airDays: true,
      country: { select: { name: true, code: true } },
    },
    // El agrupado por dia va en memoria (groupByWeekday): airDays es un CSV de texto
    // libre, no hay forma de ordenarlo por dia en SQL.
    orderBy: { title: 'asc' },
  });

  return rows.map((row) => ({ ...row, airDays: row.airDays ?? '' }));
}

// ===== PRIMER INGRESO Y DIAS ACTIVOS =====

export interface OnboardingSeriesRow {
  id: number;
  title: string;
  imageUrl: string | null;
  imageThumbUrl: string | null;
  year: number | null;
  countryName: string | null;
  /** Ultima temporada cargada: el "voy por el capitulo N" se elige ahi. */
  latestSeason: { seasonNumber: number; episodeCount: number } | null;
}

const ONBOARDING_SERIES_LIMIT = 12;

/**
 * Series al aire para el "que estas viendo?" del primer ingreso, las mas
 * seguidas primero. Mismo corte que la parrilla (getAiringSchedule) mas sin
 * +18: el modal aparece en cualquier pagina, sin la compuerta de /adultos.
 */
function onboardingSeriesWhere() {
  return {
    origin: 'CURATED',
    catalogScope: 'PERSONAL',
    visibility: 'VISIBLE',
    contentRating: { not: 'ADULT18' },
    ...airingSeriesWhere(),
  } satisfies Prisma.SeriesWhereInput;
}

export async function getOnboardingSeries(): Promise<OnboardingSeriesRow[]> {
  const rows = await prisma.series.findMany({
    where: onboardingSeriesWhere(),
    select: {
      id: true,
      title: true,
      imageUrl: true,
      imageThumbUrl: true,
      year: true,
      country: { select: { name: true } },
      seasons: {
        select: { seasonNumber: true, _count: { select: { episodes: true } } },
        orderBy: { seasonNumber: 'desc' },
        take: 1,
      },
    },
    orderBy: [{ subscriptions: { _count: 'desc' } }, { title: 'asc' }],
    take: ONBOARDING_SERIES_LIMIT,
  });

  return rows.map((row) => {
    const [season] = row.seasons;
    return {
      id: row.id,
      title: row.title,
      imageUrl: row.imageUrl,
      imageThumbUrl: row.imageThumbUrl,
      year: row.year,
      countryName: row.country?.name ?? null,
      latestSeason: season
        ? {
            seasonNumber: season.seasonNumber,
            episodeCount: season._count.episodes,
          }
        : null,
    };
  });
}

/** De `ids`, las que siguen siendo elegibles para el modal del primer ingreso. */
export async function filterOnboardingSeriesIds(
  ids: number[]
): Promise<number[]> {
  const rows = await findInChunks(ids, (chunk) =>
    prisma.series.findMany({
      where: { ...onboardingSeriesWhere(), id: { in: chunk } },
      select: { id: true },
    })
  );
  return rows.map((row) => row.id);
}

/** Marca hoy (UTC) como dia activo del usuario. Idempotente: devuelve true
 *  solo la primera vez del dia. */
export async function recordUserActiveDay(userId: string): Promise<boolean> {
  const now = new Date();
  const day = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  // Casi siempre el dia ya esta anotado: leerlo antes evita el INSERT que
  // choca con la clave (y el error que el adapter de D1 loguea por cada uno).
  const existing = await prisma.userActiveDay.findUnique({
    where: { userId_day: { userId, day } },
    select: { day: true },
  });
  if (existing) return false;
  // Dos requests en paralelo en el primer uso del dia: ON CONFLICT evita que
  // la segunda choque con la clave y el adapter de D1 loguee el error.
  const inserted = await prisma.$executeRaw(Prisma.sql`
    INSERT INTO "UserActiveDay" ("userId", "day")
    VALUES (${userId}, ${sqliteDate(day)})
    ON CONFLICT ("userId", "day") DO NOTHING`);
  return inserted > 0;
}

/**
 * Detalle para /ver/[id]: serie con todas las temporadas y episodios
 * embebidos. Solo retorna si visibility='VISIBLE' (admin/owner ven HIDDEN
 * via getWatchableSeriesByIdAdmin).
 */
export async function getWatchableSeriesById(id: number) {
  return await prisma.series.findFirst({
    where: { id, visibility: 'VISIBLE' },
    include: watchableInclude,
  });
}

/**
 * Variante admin de getWatchableSeriesById: no filtra visibility.
 * Usar solo desde rutas /admin y desde flow de owner que ya validaron sesion.
 */
export async function getWatchableSeriesByIdAdmin(id: number) {
  return await prisma.series.findUnique({
    where: { id },
    include: watchableInclude,
  });
}

/** Una serie tal como la ve el panel /admin/ver. */
export interface VerAdminRow {
  id: number;
  title: string;
  year: number | null;
  origin: string;
  catalogScope: string;
  visibility: string;
  geoRestrictedCore: boolean;
  submittedBy: string | null;
  platforms: string[];
  channels: string[];
  totalEmbeds: number;
  /**
   * Embeds que duran menos que un capitulo: trailers, teasers, clips.
   * Ya NO se publican en /ver (ver src/lib/watchable.ts), pero el panel
   * los muestra para que se puedan sacar del catalogo de verdad.
   * 0 tambien significa "ninguno sondeado todavia".
   */
  trailers: number;
  /** Desglose por estado del ultimo sondeo (ver Episode.playback). */
  playbackCounts: Record<string, number>;
  /** Episodios reproducibles desde el pais de quien mira el panel. */
  playable: number;
  lastCheckedAt: string | null;
}

/**
 * Todo lo que hoy esta publicado en /ver, para administrarlo.
 *
 * A diferencia de `/admin/series` (que filtra `origin=CURATED`) y de
 * `/admin/series/user-submitted` (que filtra `origin=USER_EMBED`), esta
 * vista NO filtra por origen: muestra /ver tal como lo ve el visitante,
 * que es justo lo que faltaba para poder auditarlo. Ojo: es una vista de
 * ADMINISTRACION del contenido embebido, no mezcla los catalogos — lo
 * que se lista es "lo que tiene embed", nunca el catalogo curado entero.
 *
 * Incluye HIDDEN a proposito: si algo esta oculto, el admin tiene que
 * poder verlo y revertirlo.
 */
export async function getVerAdminRows(
  market: string | null
): Promise<VerAdminRow[]> {
  const series = await prisma.series.findMany({
    where: {
      seasons: { some: { episodes: { some: { embedUrl: { not: null } } } } },
    },
    select: {
      id: true,
      title: true,
      year: true,
      origin: true,
      catalogScope: true,
      visibility: true,
      geoRestrictedCore: true,
      submittedBy: { select: { name: true, nickname: true } },
      seasons: {
        select: {
          episodes: {
            where: { embedUrl: { not: null } },
            select: {
              embedPlatform: true,
              embedChannelName: true,
              durationSeconds: true,
              playback: true,
              playbackBlockedMarkets: true,
              playbackCheckedAt: true,
            },
          },
        },
      },
    },
    orderBy: { title: 'asc' },
  });

  return series.map((s) => {
    const eps = s.seasons.flatMap((season) => season.episodes);
    const playbackCounts: Record<string, number> = {};
    let lastChecked: Date | null = null;
    for (const e of eps) {
      playbackCounts[e.playback] = (playbackCounts[e.playback] ?? 0) + 1;
      if (
        e.playbackCheckedAt &&
        (!lastChecked || e.playbackCheckedAt > lastChecked)
      ) {
        lastChecked = e.playbackCheckedAt;
      }
    }
    return {
      id: s.id,
      title: s.title,
      year: s.year,
      origin: s.origin,
      catalogScope: s.catalogScope,
      visibility: s.visibility,
      geoRestrictedCore: s.geoRestrictedCore,
      submittedBy: s.submittedBy?.nickname ?? s.submittedBy?.name ?? null,
      platforms: Array.from(
        new Set(eps.map((e) => e.embedPlatform).filter((p): p is string => !!p))
      ),
      channels: Array.from(
        new Set(
          eps.map((e) => e.embedChannelName).filter((c): c is string => !!c)
        )
      ),
      totalEmbeds: eps.length,
      trailers: eps.filter((e) => isTrailerLength(e.durationSeconds)).length,
      playbackCounts,
      playable: playableCountIn(eps.length, summarizePlayability(eps), market),
      lastCheckedAt: lastChecked ? lastChecked.toISOString() : null,
    };
  });
}

const watchableInclude = Prisma.validator<Prisma.SeriesInclude>()({
  watchLinks: {
    where: { official: true, ...LISTED_WATCH_LINK_WHERE },
    select: { id: true, platform: true, url: true, official: true },
    orderBy: { id: 'asc' },
  },
  country: true,
  universe: true,
  productionCompany: {
    select: { id: true, name: true },
  },
  submittedBy: {
    select: { id: true, name: true, nickname: true, role: true },
  },
  linkedSeries: {
    select: {
      id: true,
      title: true,
      imageUrl: true,
      synopsis: true,
      year: true,
    },
  },
  actors: {
    include: {
      actor: {
        select: { id: true, name: true, stageName: true, imageUrl: true },
      },
    },
    take: 8,
  },
  seasons: {
    include: {
      episodes: {
        orderBy: { episodeNumber: 'asc' },
      },
    },
    orderBy: { seasonNumber: 'asc' },
  },
  directors: {
    include: { director: { select: { id: true, name: true } } },
  },
  tags: {
    select: { tag: { select: { id: true, name: true } } },
  },
  genres: {
    select: { genre: { select: { id: true, name: true } } },
  },
  ratings: {
    select: { category: true, score: true },
  },
});

/**
 * Carga liviana de los filtros "extendidos" del catálogo (género, director,
 * actor, productora, idioma). Sólo IDs y nombres, sin includes anidados —
 * sirve para deep-links del detalle sin inflar getAllSeries.
 */
export async function getCatalogFilterIndex() {
  // Solo se indexa para series PERSONAL + CURATED — el catalogo principal
  // no muestra WATCHABLE_ONLY ni USER_EMBED, asi que sus actores/generos/
  // etc. no deben aparecer como opciones de filtro.
  const personalScope = {
    series: {
      catalogScope: 'PERSONAL',
      origin: 'CURATED',
      visibility: 'VISIBLE',
    },
  };
  const [
    genres,
    directors,
    actors,
    productionCompanies,
    languages,
    platforms,
    watchable,
  ] = await Promise.all([
    prisma.seriesGenre.findMany({
      where: personalScope,
      select: { seriesId: true, genre: { select: { name: true } } },
    }),
    prisma.seriesDirector.findMany({
      where: personalScope,
      select: { seriesId: true, director: { select: { name: true } } },
    }),
    prisma.seriesActor.findMany({
      where: personalScope,
      select: { seriesId: true, actor: { select: { name: true } } },
    }),
    prisma.series.findMany({
      where: {
        productionCompanyId: { not: null },
        catalogScope: 'PERSONAL',
        origin: 'CURATED',
        visibility: 'VISIBLE',
      },
      select: {
        id: true,
        productionCompany: { select: { name: true } },
      },
    }),
    prisma.series.findMany({
      where: {
        originalLanguageId: { not: null },
        catalogScope: 'PERSONAL',
        origin: 'CURATED',
        visibility: 'VISIBLE',
      },
      select: {
        id: true,
        originalLanguage: { select: { name: true } },
      },
    }),
    prisma.watchLink.findMany({
      where: { ...personalScope, ...LISTED_WATCH_LINK_WHERE },
      select: { seriesId: true, platform: true },
    }),
    // Las que ademas se ven en /ver: mismo criterio que getWatchableSeries.
    prisma.series.findMany({
      where: {
        catalogScope: 'PERSONAL',
        origin: 'CURATED',
        visibility: 'VISIBLE',
        ...HAS_WATCHABLE_EPISODE,
      },
      select: { id: true },
    }),
  ]);

  return {
    genres,
    directors,
    actors,
    productionCompanies,
    languages,
    platforms,
    watchableIds: watchable.map((s) => s.id),
  };
}

/**
 * Obtener una serie por ID con toda la información (publico). Devuelve null
 * si origin='USER_EMBED' — los detalles user-submitted viven solo en /ver,
 * no en /series/[id]. Para acceso admin, usar getSeriesByIdAdmin.
 *
 * Si se pasa `userId`, los includes de `viewStatus` (a nivel serie, season
 * y episode) se filtran por ese usuario para que el render publico no
 * exponga el estado de otros usuarios.
 */
/** Serie sin ficha de catalogo que igual se ve en /ver: ese es su destino. */
export async function getWatchOnlySeries(id: number) {
  return prisma.series.findFirst({
    where: { id, visibility: 'VISIBLE', ...HAS_WATCHABLE_EPISODE },
    select: { id: true, title: true },
  });
}

export async function getSeriesById(id: number, userId?: string) {
  return await prisma.series.findFirst({
    where: {
      id,
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
    },
    include: buildSeriesFullInclude(userId),
  });
}

/**
 * Variante admin: no filtra origin y trae TODOS los viewStatuses (para
 * que el admin pueda ver el estado de todos los usuarios). Usar solo
 * desde rutas /admin que ya validaron sesion ADMIN/MODERATOR.
 */
/** Reseñas publicadas de una serie: las que se ven en su ficha. */
export async function countPublishedReviews(seriesId: number) {
  return prisma.review.count({ where: { seriesId, status: 'PUBLISHED' } });
}

export async function getSeriesByIdAdmin(id: number) {
  return await prisma.series.findUnique({
    where: { id },
    include: buildSeriesFullInclude(undefined, { adminViewAll: true }),
  });
}

// Filter helper para viewStatus segun el userId:
// - userId presente: trae solo el row del usuario actual (take: 1)
// - userId ausente + adminViewAll: trae TODO (vista admin completa)
// - userId ausente + !adminViewAll: NO trae nada (vista publica anonima)
function viewStatusFilter(userId?: string, adminViewAll = false) {
  if (userId) return { where: { userId }, take: 1 };
  if (adminViewAll) return true as const;
  return { where: { userId: '__none__' }, take: 0 };
}

function buildSeriesFullInclude(
  userId?: string,
  opts: { adminViewAll?: boolean } = {}
) {
  const vs = viewStatusFilter(userId, opts.adminViewAll);
  return {
    country: true,
    universe: true,
    seasons: {
      include: {
        actors: {
          include: {
            actor: true,
          },
        },
        episodes: {
          include: {
            viewStatus: vs,
            // Solo el conteo para el badge de EpisodesList — el contenido
            // (con replies + user de cada comentario) se pide bajo demanda
            // via GET /api/episodes/[id]/comments cuando el usuario expande
            // esa fila (CommentsList ya hace ese fetch). Antes esto traia
            // el arbol completo de TODOS los episodios en cada carga de
            // /series/[id], se expandiera algo o no.
            _count: {
              select: { comments: { where: { parentId: null } } },
            },
          },
          orderBy: {
            episodeNumber: 'asc',
          },
        },
        ratings: true,
        viewStatus: vs,
      },
      orderBy: {
        seasonNumber: 'asc',
      },
    },
    actors: {
      include: {
        actor: true,
      },
    },
    directors: {
      include: {
        director: true,
      },
    },
    ratings: true,
    // Removido: CommentsSection pide GET /api/series/[id]/comments por su
    // cuenta al montar (mismo criterio que el resto). El query anterior ni
    // siquiera filtraba parentId=null ni sanitizaba isAnonymous/isPrivate
    // como si hace la ruta de API — mezclaba replies como si fueran
    // comentarios de primer nivel.
    viewStatus: vs,
    tags: {
      include: {
        tag: true,
      },
    },
    infoBlocks: {
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    },
    productionCompany: true,
    originalLanguage: true,
    dubbings: {
      include: {
        language: true,
      },
    },
    genres: {
      include: {
        genre: true,
      },
    },
    watchLinks: { where: LISTED_WATCH_LINK_WHERE },
    relatedSeriesFrom: {
      include: {
        relatedSeries: {
          select: {
            id: true,
            title: true,
            imageUrl: true,
            imageThumbUrl: true,
            imagePosition: true,
            year: true,
            type: true,
          },
        },
      },
    },
    relatedSeriesTo: {
      include: {
        mainSeries: {
          select: {
            id: true,
            title: true,
            imageUrl: true,
            imageThumbUrl: true,
            imagePosition: true,
            year: true,
            type: true,
          },
        },
      },
    },
    // User-embeds que se asociaron a esta serie CURATED via /ver/agregar.
    // Para mostrar badge "También disponible para ver →" en /series/[id].
    // Solo trae los VISIBLE — si el admin escondió alguno, no aparece.
    linkedFromUserEmbeds: {
      where: { origin: 'USER_EMBED', visibility: 'VISIBLE' },
      select: { id: true, title: true },
    },
  } satisfies Prisma.SeriesInclude;
}

// ============================================
// ACTORES
// ============================================

/**
 * Campos de Series seguros para una tarjeta de filmografia publica.
 *
 * Es la lista blanca que usan las fichas de actor y director. Excluye a
 * proposito `review`, `observations` y `notesPrivate` (notas privadas de
 * curaduria) y todo el resto de columnas pesadas que la tarjeta no usa.
 */
const PUBLIC_SERIES_CARD_SELECT = {
  id: true,
  title: true,
  year: true,
  type: true,
  imageUrl: true,
  imageThumbUrl: true,
  // La sinopsis es publica (se muestra en /series/[id]) y la necesita la
  // vista rapida de las tarjetas: sin ella el preview no diria nada que
  // la propia tarjeta no muestre ya.
  synopsis: true,
  country: { select: { name: true, code: true } },
} as const;

/**
 * Obtener un actor por ID con sus series
 */
export async function getActorById(id: number) {
  // Filtra series por origin='CURATED' y catalogScope='PERSONAL' — los
  // actores asociados a USER_EMBED no exponen sus aportes en /actores/[id].
  //
  // `select` explicito, no `include`: la ficha de actor es publica y su
  // componente de render es 'use client', asi que TODO lo que traigamos
  // viaja en el payload RSC del HTML. Con `include` se colaban `review`,
  // `observations` y `notesPrivate` de cada serie (notas privadas de
  // curaduria). Al agregar un campo aca, chequear que sea publicable.
  return await prisma.actor.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      stageName: true,
      birthDate: true,
      nationality: true,
      imageUrl: true,
      biography: true,
      funFacts: true,
      isPlaceholder: true,
      aliases: true,
      imdbUrl: true,
      mdlUrl: true,
      wikiUrl: true,
      series: {
        where: { series: { origin: 'CURATED', catalogScope: 'PERSONAL' } },
        select: {
          character: true,
          isMain: true,
          series: { select: PUBLIC_SERIES_CARD_SELECT },
        },
      },
      seasons: {
        where: {
          season: {
            series: { origin: 'CURATED', catalogScope: 'PERSONAL' },
          },
        },
        select: {
          character: true,
          isMain: true,
          season: {
            select: {
              seasonNumber: true,
              series: { select: PUBLIC_SERIES_CARD_SELECT },
            },
          },
        },
      },
    },
  });
}

/**
 * Obtener todos los actores con conteo de series/temporadas
 */
export async function getAllActorsWithCount() {
  // _count.series cuenta solo CURATED+PERSONAL: actores que solo aparecen
  // en USER_EMBED no inflan el listing /actores.
  return await prisma.actor.findMany({
    include: {
      _count: {
        select: {
          series: {
            where: {
              series: { origin: 'CURATED', catalogScope: 'PERSONAL' },
            },
          },
          seasons: {
            where: {
              season: {
                series: { origin: 'CURATED', catalogScope: 'PERSONAL' },
              },
            },
          },
        },
      },
    },
    orderBy: { name: 'asc' },
  });
}

// ============================================
// DIRECTORES
// ============================================

/**
 * Obtener todos los directores con conteo de series
 */
export async function getAllDirectorsWithCount() {
  return await prisma.director.findMany({
    include: {
      _count: {
        select: {
          series: {
            where: {
              series: { origin: 'CURATED', catalogScope: 'PERSONAL' },
            },
          },
        },
      },
    },
    orderBy: { name: 'asc' },
  });
}

/**
 * Guionista con créditos públicos, fuentes y destinos según alcance editorial.
 */
const PUBLIC_WRITER_SERIES_WHERE: Prisma.SeriesWhereInput = {
  visibility: 'VISIBLE',
  OR: [{ origin: 'CURATED', catalogScope: 'PERSONAL' }, HAS_WATCHABLE_EPISODE],
};

export async function getWritersIndex() {
  const writers = await prisma.writer.findMany({
    where: { series: { some: { series: PUBLIC_WRITER_SERIES_WHERE } } },
    select: {
      id: true,
      name: true,
      aliases: true,
      nationality: true,
      imageUrl: true,
      biography: true,
      _count: {
        select: { series: { where: { series: PUBLIC_WRITER_SERIES_WHERE } } },
      },
    },
  });
  return writers
    .map(({ _count, ...writer }) => ({ ...writer, creditCount: _count.series }))
    .sort(
      (a, b) =>
        b.creditCount - a.creditCount ||
        a.name.localeCompare(b.name) ||
        a.id - b.id
    );
}

export async function getPublicWriterCredits(seriesId: number) {
  return prisma.seriesWriter.findMany({
    where: { seriesId, series: { visibility: 'VISIBLE' } },
    orderBy: { writer: { name: 'asc' } },
    select: { writer: { select: { id: true, name: true } } },
  });
}

export async function getWriterById(id: number) {
  const writer = await prisma.writer.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      aliases: true,
      nationality: true,
      biography: true,
      imageUrl: true,
      imageSource: true,
      imageAttribution: true,
      imageLicense: true,
      bioSourceUrl: true,
      imdbUrl: true,
      mdlUrl: true,
      wikiUrl: true,
      wikidataId: true,
      series: {
        where: { series: PUBLIC_WRITER_SERIES_WHERE },
        orderBy: { series: { title: 'asc' } },
        select: {
          sourceUrl: true,
          series: {
            select: {
              ...PUBLIC_SERIES_CARD_SELECT,
              origin: true,
              catalogScope: true,
            },
          },
        },
      },
    },
  });
  if (!writer) return null;
  return {
    ...writer,
    series: writer.series.map((credit) => ({
      ...credit,
      href: getContentUrl(credit.series),
    })),
  };
}

/** Obtener un director por ID con sus series. */
export async function getDirectorById(id: number) {
  // Mismo criterio que getActorById: `select` explicito porque la ficha es
  // publica y se renderiza en un client component.
  return await prisma.director.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      nationality: true,
      imageUrl: true,
      biography: true,
      aliases: true,
      imdbUrl: true,
      mdlUrl: true,
      wikiUrl: true,
      birthYear: true,
      awards: true,
      series: {
        where: { series: { origin: 'CURATED', catalogScope: 'PERSONAL' } },
        select: {
          series: {
            select: { ...PUBLIC_SERIES_CARD_SELECT, overallRating: true },
          },
        },
      },
    },
  });
}

// ============================================
// INDICES PUBLICOS DE PERSONAS Y PRODUCTORAS
// ============================================

/**
 * Listados paginados para /actores, /directores y /productoras.
 *
 * Van en SQL crudo a proposito: Prisma no sabe ordenar por un `_count`
 * FILTRADO (necesitamos contar solo creditos en series CURATED+PERSONAL, para
 * respetar la separacion con el catalogo de /ver), y ordenar por relevancia es
 * justo lo que hace util a estos indices — alfabetico deja arriba a los 910
 * actores de un solo credito. Asi el conteo, el orden y el limite ocurren en
 * una sola query, sin traer la tabla entera a memoria.
 */

export interface PersonIndexRow {
  id: number;
  name: string;
  stageName: string | null;
  imageUrl: string | null;
  nationality: string | null;
  biography: string | null;
  creditCount: number;
}

export interface CompanyIndexRow {
  id: number;
  name: string;
  imageUrl: string | null;
  description: string | null;
  countryName: string | null;
  seriesCount: number;
}

// Los tres indices devuelven la tabla COMPLETA, ordenada por creditos.
//
// Antes recibian q/nationality/sort/page y corrian por request: la pagina
// leia searchParams, asi que Next la servia 100% dinamica (su
// `export const revalidate` no aplicaba) y cada visita —incluida la de cada
// crawler paginando el indice— pagaba dos consultas, una con subconsultas
// correlacionadas por fila y otra con el COUNT(*) del total. Ahora las
// paginas son estaticas y filtran en el cliente (ver PeopleIndexShell), asi
// que esto corre una vez por revalidacion en vez de una vez por visita.

/** Indice publico de actores. El placeholder "Actor no identificado" no es
 *  una persona (ver src/lib/placeholder-actor.ts) y nunca entra. */
export async function getActorsIndex(): Promise<PersonIndexRow[]> {
  return await prisma.$queryRaw<PersonIndexRow[]>(
    Prisma.sql`
    SELECT p.id, p.name, p."stageName", p."imageUrl", p.nationality,
           p.biography,
           (
             COALESCE((
               SELECT COUNT(*) FROM "SeriesActor" sa
               JOIN "Series" s ON s.id = sa."seriesId"
               WHERE sa."actorId" = p.id
                 AND s.origin = 'CURATED' AND s."catalogScope" = 'PERSONAL'
             ), 0)
             + COALESCE((
               SELECT COUNT(*) FROM "SeasonActor" sea
               JOIN "Season" se ON se.id = sea."seasonId"
               JOIN "Series" s2 ON s2.id = se."seriesId"
               WHERE sea."actorId" = p.id
                 AND s2.origin = 'CURATED' AND s2."catalogScope" = 'PERSONAL'
             ), 0)
           ) AS "creditCount"
    FROM "Actor" p
    WHERE p."isPlaceholder" = false
    ORDER BY "creditCount" DESC, p.name ASC
  `
  );
}

/** Indice publico de directores. */
export async function getDirectorsIndex(): Promise<PersonIndexRow[]> {
  return await prisma.$queryRaw<PersonIndexRow[]>(
    Prisma.sql`
    SELECT p.id, p.name, NULL AS "stageName", p."imageUrl",
           p.nationality, p.biography,
           COALESCE((
             SELECT COUNT(*) FROM "SeriesDirector" sd
             JOIN "Series" s ON s.id = sd."seriesId"
             WHERE sd."directorId" = p.id
               AND s.origin = 'CURATED' AND s."catalogScope" = 'PERSONAL'
           ), 0) AS "creditCount"
    FROM "Director" p
    ORDER BY "creditCount" DESC, p.name ASC
  `
  );
}

/** Indice publico de productoras. Cuenta sobre SeriesProductionCompany
 *  (co-producciones), no sobre la relacion legacy 1-a-N. */
export async function getProductionCompaniesIndex(): Promise<
  CompanyIndexRow[]
> {
  return await prisma.$queryRaw<CompanyIndexRow[]>(
    Prisma.sql`
    SELECT p.id, p.name, p."imageUrl", p.description,
           c.name AS "countryName",
           COALESCE((
             SELECT COUNT(*) FROM "SeriesProductionCompany" spc
             JOIN "Series" s ON s.id = spc."seriesId"
             WHERE spc."productionCompanyId" = p.id
               AND s.origin = 'CURATED' AND s."catalogScope" = 'PERSONAL'
           ), 0) AS "seriesCount"
    FROM "ProductionCompany" p
    LEFT JOIN "Country" c ON c.id = p."countryId"
    ORDER BY "seriesCount" DESC, p.name ASC
  `
  );
}

/** Ficha publica de productora: datos + filmografia curada. */
export async function getProductionCompanyById(id: number) {
  return await prisma.productionCompany.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      imageUrl: true,
      websiteUrl: true,
      youtubeUrl: true,
      foundedYear: true,
      country: true,
      countryRef: { select: { name: true, code: true } },
      seriesLinks: {
        where: {
          series: { origin: 'CURATED', catalogScope: 'PERSONAL' },
        },
        select: { series: { select: PUBLIC_SERIES_CARD_SELECT } },
      },
    },
  });
}

/** Nacionalidades disponibles, para el filtro de los indices. */
/**
 * Lista de nacionalidades para el filtro de /actores, /directores y
 * /productoras. Esas tres rutas leen `searchParams`, asi que Next las sirve
 * 100% dinamicas (su `export const revalidate` no aplica) y esta consulta
 * —un DISTINCT sobre las tablas completas de Actor y Director— corria en CADA
 * request, incluidas las de los crawlers paginando el indice. Es una lista que
 * cambia cuando se carga una persona nueva: 24h de cache de sobra.
 */
export const getPeopleNationalities = unstable_cache(
  fetchPeopleNationalities,
  ['people-nationalities-v1'],
  // 1 semana, igual que el `revalidate` de las paginas que la usan. Next
  // resuelve el TTL efectivo de una ruta como el MINIMO entre el del segmento
  // y el de los caches que consume: con 86400 aca, /actores y /directores
  // quedaban clavadas en 1d por mas que declararan 604800.
  { revalidate: 604800 }
);

async function fetchPeopleNationalities(): Promise<string[]> {
  const rows = await prisma.$queryRaw<{ nationality: string }[]>(
    Prisma.sql`
    SELECT DISTINCT nationality FROM (
      SELECT nationality FROM "Actor" WHERE nationality IS NOT NULL
      UNION
      SELECT nationality FROM "Director" WHERE nationality IS NOT NULL
    ) t
    ORDER BY nationality ASC
  `
  );
  return rows.map((r) => r.nationality);
}

/**
 * Id del director homonimo, si existe.
 *
 * Hay personas que actuan y dirigen (5 en el catalogo). Cada una vive en dos
 * tablas distintas y hasta ahora sus fichas no se conocian entre si. Unificar
 * Actor y Director en un modelo `Person` seria un cambio grande para 5 casos:
 * alcanza con cruzar los links.
 */
export async function findDirectorIdByName(
  name: string
): Promise<number | null> {
  const director = pickSameText(
    await prisma.director.findMany({
      where: sameTextCandidates('name', name),
      select: { id: true, name: true },
    }),
    (row) => row.name,
    name
  );
  return director?.id ?? null;
}

/** Contraparte: id del actor homonimo, para la ficha de director. */
export async function findActorIdByName(name: string): Promise<number | null> {
  const actor = pickSameText(
    await prisma.actor.findMany({
      where: { ...sameTextCandidates('name', name), isPlaceholder: false },
      select: { id: true, name: true },
    }),
    (row) => row.name,
    name
  );
  return actor?.id ?? null;
}

// ============================================
// TAGS
// ============================================

/**
 * Obtener un tag por ID con todas sus series
 */
export async function getTagById(id: number) {
  // Filtra series por origin='CURATED' y catalogScope='PERSONAL' — los tags
  // de USER_EMBED no exponen sus aportes en /tags/[id].
  // `select` explicito por el mismo motivo que getActorById: /tags/[id] es
  // publica y renderiza en un client component, asi que `include` filtraba
  // `review`/`observations`/`notesPrivate` al payload RSC.
  return await prisma.tag.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      category: true,
      series: {
        where: { series: { origin: 'CURATED', catalogScope: 'PERSONAL' } },
        select: {
          series: {
            select: {
              ...PUBLIC_SERIES_CARD_SELECT,
              universe: { select: { name: true } },
            },
          },
        },
      },
    },
  });
}

// ============================================
// PAÍSES
// ============================================

/**
 * Obtener todos los países con conteo de series
 */
export async function getAllCountries() {
  const countries = await prisma.country.findMany({
    include: {
      _count: {
        select: {
          series: {
            where: { origin: 'CURATED', catalogScope: 'PERSONAL' },
          },
        },
      },
    },
    orderBy: {
      name: 'asc',
    },
  });

  return countries;
}

/**
 * Obtener todos los géneros
 */
export async function getAllGenres() {
  return await prisma.genre.findMany({
    orderBy: {
      name: 'asc',
    },
  });
}

// ============================================
// ESTADÍSTICAS
// ============================================

/**
 * Obtener estadísticas generales de la base de datos
 */
export async function getStats() {
  const [
    totalSeries,
    totalSeasons,
    totalActors,
    totalCountries,
    totalEpisodes,
  ] = await Promise.all([
    prisma.series.count(),
    prisma.season.count(),
    prisma.actor.count(),
    prisma.country.count(),
    prisma.episode.count(),
  ]);

  return {
    totalSeries,
    totalSeasons,
    totalActors,
    totalCountries,
    totalEpisodes,
  };
}

// ============================================
// PANEL DE COLABORADOR (rol COLLABORATOR)
// ============================================

export interface CollaboratorStats {
  totalWatching: number;
  totalWatched: number;
  totalFavorites: number;
  totalComments: number;
  totalReviews: number;
  totalSubscriptions: number;
}

/**
 * Estadisticas agregadas de los aportes de un colaborador externo
 * (Series con origin=USER_EMBED, submittedById=userId). Mismo patron de
 * agregacion anonima que /api/stats/public: solo counts, nunca se expone
 * identidad de quien vio/comento/voto — ni siquiera al propio colaborador
 * dueño del contenido.
 */
export async function getCollaboratorStats(
  userId: string
): Promise<CollaboratorStats> {
  // Subconsulta por relacion, no una lista de ids: un colaborador con
  // cientos de aportes pasaria el limite de parametros de D1.
  const series = { origin: 'USER_EMBED', submittedById: userId } as const;
  const [
    totalWatching,
    totalWatched,
    totalFavorites,
    totalComments,
    totalReviews,
    totalSubscriptions,
  ] = await Promise.all([
    prisma.viewStatus.count({ where: { series, status: 'VIENDO' } }),
    prisma.viewStatus.count({ where: { series, status: 'VISTA' } }),
    prisma.userFavorite.count({ where: { series } }),
    prisma.comment.count({ where: { series } }),
    prisma.review.count({ where: { series } }),
    prisma.seriesSubscription.count({ where: { series } }),
  ]);

  return {
    totalWatching,
    totalWatched,
    totalFavorites,
    totalComments,
    totalReviews,
    totalSubscriptions,
  };
}

// ============================================
// SOPORTE PRIVADO COLABORADOR <-> CURADURIA
// ============================================

// Nombre a mostrar dentro del canal privado. A diferencia del render
// publico (formatPublicName), aca las dos partes ya saben con quien
// hablan: se prioriza el nickname y se cae al nombre real.
function supportDisplayName(
  user: { name: string | null; nickname: string | null } | null
): string | null {
  if (!user) return null;
  return user.nickname || user.name || null;
}

export interface SupportThreadListRow {
  id: number;
  subject: string;
  status: string;
  updatedAt: string;
  authorName: string | null;
  messageCount: number;
  lastMessage: string | null;
}

const THREAD_LIST_SELECT = {
  id: true,
  subject: true,
  status: true,
  updatedAt: true,
  user: { select: { name: true, nickname: true } },
  _count: { select: { messages: true } },
  // Solo el ultimo mensaje: alcanza para el preview de la bandeja y evita
  // traer conversaciones enteras para pintar una lista.
  messages: {
    orderBy: { createdAt: 'desc' },
    take: 1,
    select: { body: true },
  },
} as const;

function toThreadRow(thread: {
  id: number;
  subject: string;
  status: string;
  updatedAt: Date;
  user: { name: string | null; nickname: string | null } | null;
  _count: { messages: number };
  messages: { body: string }[];
}): SupportThreadListRow {
  return {
    id: thread.id,
    subject: thread.subject,
    status: thread.status,
    updatedAt: thread.updatedAt.toISOString(),
    authorName: supportDisplayName(thread.user),
    messageCount: thread._count.messages,
    lastMessage: thread.messages[0]?.body ?? null,
  };
}

/** Consultas abiertas por un colaborador — su propia bandeja. */
export async function getSupportThreadsForUser(
  userId: string
): Promise<SupportThreadListRow[]> {
  const threads = await prisma.supportThread.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    select: THREAD_LIST_SELECT,
  });
  return threads.map(toThreadRow);
}

/** Bandeja de curaduria: todas las consultas, las pendientes primero. */
export async function getAllSupportThreads(): Promise<SupportThreadListRow[]> {
  const threads = await prisma.supportThread.findMany({
    orderBy: { updatedAt: 'desc' },
    select: THREAD_LIST_SELECT,
  });
  // El orden real es por urgencia, no por fecha: lo que espera respuesta
  // de curaduria va arriba, lo cerrado al fondo.
  const weight: Record<string, number> = { OPEN: 0, ANSWERED: 1, CLOSED: 2 };
  return threads
    .map(toThreadRow)
    .sort((a, b) => (weight[a.status] ?? 0) - (weight[b.status] ?? 0));
}

export interface SupportThreadDetailData {
  id: number;
  subject: string;
  status: string;
  createdAt: string;
  userId: string;
  authorName: string | null;
  messages: {
    id: number;
    body: string;
    createdAt: string;
    fromStaff: boolean;
    authorName: string | null;
  }[];
}

/**
 * Un hilo con toda su conversacion. Devuelve `null` si no existe — el
 * control de quien puede verlo queda en la pagina, que conoce al viewer.
 */
export async function getSupportThreadDetail(
  id: number
): Promise<SupportThreadDetailData | null> {
  const thread = await prisma.supportThread.findUnique({
    where: { id },
    select: {
      id: true,
      subject: true,
      status: true,
      createdAt: true,
      userId: true,
      user: { select: { name: true, nickname: true } },
      messages: {
        orderBy: { createdAt: 'asc' },
        select: {
          id: true,
          body: true,
          createdAt: true,
          fromStaff: true,
          user: { select: { name: true, nickname: true } },
        },
      },
    },
  });
  if (!thread) return null;

  return {
    id: thread.id,
    subject: thread.subject,
    status: thread.status,
    createdAt: thread.createdAt.toISOString(),
    userId: thread.userId,
    authorName: supportDisplayName(thread.user),
    messages: thread.messages.map((item) => ({
      id: item.id,
      body: item.body,
      createdAt: item.createdAt.toISOString(),
      fromStaff: item.fromStaff,
      authorName: supportDisplayName(item.user),
    })),
  };
}

// ============================================
// UTILIDADES
// ============================================

/**
 * Cerrar la conexión a la base de datos
 */
export async function disconnect() {
  await prisma.$disconnect();
}

export async function getCatalogBasedOnValues() {
  const results = await prisma.series.findMany({
    where: { basedOn: { not: null }, origin: 'CURATED' },
    select: { basedOn: true },
    orderBy: { basedOn: 'asc' },
  });
  return results.map((result) => result.basedOn);
}

export async function resolveBasedOnValue(value: string | null | undefined) {
  if (value === undefined || value === null) return value;
  const normalized = normalizeBasedOn(value);
  if (!normalized) return null;
  const existing = await prisma.series.groupBy({
    by: ['basedOn'],
    where: { basedOn: { not: null } },
    _count: { _all: true },
  });
  existing.sort(
    (a, b) =>
      b._count._all - a._count._all ||
      (a.basedOn ?? '').localeCompare(b.basedOn ?? '')
  );
  const match = existing.find(
    (entry) =>
      normalizeBasedOn(entry.basedOn ?? '').toLowerCase() ===
      normalized.toLowerCase()
  );
  return match?.basedOn ? normalizeBasedOn(match.basedOn) : normalized;
}

export async function getBasedOnDirectory() {
  const rows = await prisma.series.findMany({
    where: { basedOn: { not: null } },
    select: { id: true, title: true, basedOn: true },
    orderBy: [{ basedOn: 'asc' }, { title: 'asc' }],
  });
  const entries = new Map<string, BasedOnEntry>();
  for (const row of rows) {
    if (row.basedOn === null) continue;
    const entry = entries.get(row.basedOn) ?? {
      value: row.basedOn,
      series: [],
    };
    entry.series.push({ id: row.id, title: row.title });
    entries.set(row.basedOn, entry);
  }
  return [...entries.values()];
}

export async function changeBasedOnValue(
  source: string,
  target: string | null,
  action: 'rename' | 'merge' | 'remove',
  expectedIds: number[]
) {
  return inSequence(async (tx) => {
    const rows = await tx.series.findMany({
      where: { basedOn: source },
      select: { id: true },
    });
    const actual = rows.map((row) => row.id).sort((a, b) => a - b);
    if (
      JSON.stringify(actual) !==
      JSON.stringify([...expectedIds].sort((a, b) => a - b))
    )
      throw new Error('STALE');
    if (target !== null) {
      const exists = await tx.series.count({ where: { basedOn: target } });
      if (
        (action === 'rename' && exists > 0) ||
        (action === 'merge' && exists === 0)
      )
        throw new Error('TARGET');
    }
    const count = await countInChunks(expectedIds, (chunk) =>
      tx.series.updateMany({
        where: { id: { in: chunk }, basedOn: source },
        data: { basedOn: target },
      })
    );
    if (count !== expectedIds.length) throw new Error('STALE');
    return count;
  });
}

/** Serialize main-story changes per universe so concurrent edits keep one cover. */
export async function saveSeriesInUniverse<T>(
  universeId: number | null,
  isMain: boolean,
  save: (transaction: AppTransactionClient) => Promise<T>
): Promise<T> {
  return inSequence(async (transaction) => {
    await prepareUniverseSlot(transaction, universeId, isMain);
    return save(transaction);
  });
}

/**
 * Bloquea el universo y, si la serie pasa a ser la principal, desmarca la
 * anterior. Va dentro de la transaccion del caller.
 */
export async function prepareUniverseSlot(
  transaction: AppTransactionClient,
  universeId: number | null,
  isMain: boolean
): Promise<void> {
  if (universeId === null) return;
  await transaction.universe.update({
    where: { id: universeId },
    data: { updatedAt: new Date() },
  });
  if (isMain) {
    await transaction.series.updateMany({
      where: { universeId, isUniverseMain: true },
      data: { isUniverseMain: false },
    });
  }
}

export async function getUserSeriesStatuses(userId: string, all: boolean) {
  return prisma.viewStatus.findMany({
    where: {
      userId,
      status: all ? undefined : 'VISTA',
      seriesId: { not: null },
    },
    select: { seriesId: true, status: true },
  });
}

export async function getPublicUniverseSeries(universeId: number) {
  return prisma.series.findMany({
    where: {
      universeId,
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
    },
    select: {
      id: true,
      title: true,
      imageUrl: true,
      imageThumbUrl: true,
      imagePosition: true,
      year: true,
      type: true,
      isUniverseMain: true,
    },
    orderBy: [
      { isUniverseMain: 'desc' },
      { year: 'asc' },
      { title: 'asc' },
      { id: 'asc' },
    ],
  });
}

export interface SeriesEpisodeOrder {
  id: number;
  seasonNumber: number;
  episodeNumber: number;
  title: string | null;
}

/**
 * Episodios de una serie ordenados por (seasonNumber, episodeNumber). Acepta
 * el client que le pasa setProgress (T05, src/lib/tracking.ts) junto con
 * sus escrituras.
 */
export async function getSeriesEpisodesOrdered(
  client: AppTransactionClient,
  seriesId: number
): Promise<SeriesEpisodeOrder[]> {
  const seasons = await client.season.findMany({
    where: { seriesId },
    select: {
      seasonNumber: true,
      episodes: { select: { id: true, episodeNumber: true, title: true } },
    },
    orderBy: { seasonNumber: 'asc' },
  });

  return seasons.flatMap((season) =>
    [...season.episodes]
      .sort((a, b) => a.episodeNumber - b.episodeNumber)
      .map((ep) => ({
        id: ep.id,
        seasonNumber: season.seasonNumber,
        episodeNumber: ep.episodeNumber,
        title: ep.title,
      }))
  );
}

/** Publicly accessible works shared by community discovery and review statistics. */
export const PUBLIC_REVIEW_SERIES = {
  visibility: 'VISIBLE',
  OR: [{ origin: 'CURATED', catalogScope: 'PERSONAL' }, HAS_WATCHABLE_EPISODE],
} satisfies Prisma.SeriesWhereInput;

export async function getPublishedReviewStats(since?: Date) {
  const published = { status: 'PUBLISHED' as const };
  const [total, recent] = await Promise.all([
    prisma.review.count({ where: published }),
    since
      ? prisma.review.count({
          where: { ...published, publishedAt: { gte: since } },
        })
      : Promise.resolve(0),
  ]);
  return { total, recent };
}

export function getActiveCommunityUsersWhere(
  since: Date
): Prisma.UserWhereInput {
  return {
    banned: false,
    OR: [
      { viewStatuses: { some: { updatedAt: { gte: since } } } },
      { reviews: { some: { status: 'PUBLISHED', updatedAt: { gte: since } } } },
      { comments: { some: { isPrivate: false, updatedAt: { gte: since } } } },
      { userRatings: { some: { updatedAt: { gte: since } } } },
      { favorites: { some: { createdAt: { gte: since } } } },
      {
        communityTopics: {
          some: {
            visibility: 'PUBLIC',
            moderationHidden: false,
            createdAt: { gte: since },
          },
        },
      },
      {
        communityReplies: {
          some: {
            moderationHidden: false,
            topic: { visibility: 'PUBLIC', moderationHidden: false },
            createdAt: { gte: since },
          },
        },
      },
    ],
  };
}

/** Public community discovery contains published reviews, never tracking or notes. */
export async function getCommunityReviews(
  page = 1,
  search = '',
  viewerId?: string
) {
  if (!Number.isSafeInteger(page) || page < 1 || page > 71582788) {
    throw new RangeError('Invalid community page');
  }
  const query = search.trim();
  if (query.length > 100) throw new RangeError('Community query too long');
  const rows = await prisma.review.findMany({
    where: {
      status: 'PUBLISHED',
      user: communityPublicAuthorWhere(viewerId),
      series: {
        ...PUBLIC_REVIEW_SERIES,
        ...(query ? { title: { contains: query } } : {}),
      },
    },
    orderBy: [{ publishedAt: { sort: 'desc', nulls: 'last' } }, { id: 'desc' }],
    take: 31,
    skip: (page - 1) * 30,
    select: {
      id: true,
      title: true,
      hasSpoilers: true,
      body: true,
      publishedAt: true,
      helpfulCount: true,
      user: { select: communityAuthorSelect },
      series: {
        select: {
          id: true,
          title: true,
          origin: true,
          catalogScope: true,
          imageUrl: true,
          imageThumbUrl: true,
        },
      },
    },
  });
  return {
    hasNext: rows.length > 30,
    items: rows.slice(0, 30).map((row) => ({
      id: row.id,
      title: row.hasSpoilers ? null : row.title,
      excerpt: row.hasSpoilers ? null : communityExcerpt(row.body),
      publishedAt: row.publishedAt?.toISOString() ?? null,
      helpfulCount: row.helpfulCount,
      author: communityAuthor(row.user),
      series: {
        id: row.series.id,
        title: row.series.title,
        origin: row.series.origin,
        catalogScope: row.series.catalogScope,
        imageUrl: cardImageUrl(row.series),
      },
    })),
  };
}

/** Compare-and-set protects a concurrent mark/unmark or correction from stale UI.
 *  `count` is not "rows matched": D1 adds the TrackingEvent row the history
 *  trigger writes (count 2 when the date changes). The unique (userId,
 *  target) means at most one ViewStatus matches, so any write is the save. */
export async function correctWatchDate(
  userId: string,
  target: WatchDateTarget,
  watchedDate: Date | null,
  expectedDate: Date | null
) {
  const result = await prisma.viewStatus.updateMany({
    where: { userId, ...target, status: 'VISTA', watchedDate: expectedDate },
    data: { watchedDate },
  });
  return result.count > 0;
}

export async function getWatchDate(userId: string, target: WatchDateTarget) {
  return prisma.viewStatus.findFirst({
    where: { userId, ...target, status: 'VISTA' },
    select: { watchedDate: true },
  });
}

/** Every chapter the user marked watched, in one query. Asking for each
 *  episode's viewStatus inside the series select made Prisma split the
 *  episode ids into ~100-id queries: ~70 extra D1 round trips for a library
 *  with 7,000 chapters, the bulk of /api/user/library's 17 s. */
async function watchedEpisodeIds(userId: string): Promise<Set<number>> {
  const rows = await prisma.viewStatus.findMany({
    where: { userId, status: 'VISTA', episodeId: { not: null } },
    select: { episodeId: true },
  });
  return new Set(
    rows.flatMap((row) => (row.episodeId === null ? [] : [row.episodeId]))
  );
}

/** Seasons in the shape computeWatchingProgress reads, from watchedEpisodeIds. */
function withWatchedEpisodes<
  Season extends { episodes: Array<{ id: number }> },
>(seasons: Season[], watched: ReadonlySet<number>) {
  return seasons.map((season) => ({
    ...season,
    episodes: season.episodes.map((episode) => ({
      ...episode,
      viewStatus: watched.has(episode.id) ? [{ status: 'VISTA' }] : [],
    })),
  }));
}

/** Series fields a personal tracking card needs. Never the editorial
 *  review/observations (may be private) or unrelated metadata. The user's
 *  progress comes from watchedEpisodeIds, not from here. */
const WATCHING_SERIES_SELECT = {
  id: true,
  title: true,
  originalTitle: true,
  origin: true,
  catalogScope: true,
  linkedSeriesId: true,
  year: true,
  imageUrl: true,
  imageThumbUrl: true,
  airDays: true,
  // isAiringNow lo necesita: sin el, una serie en emision ofrece "terminarla".
  createdAt: true,
  country: { select: { name: true } },
  watchLinks: {
    where: { official: true, ...LISTED_WATCH_LINK_WHERE },
    select: { id: true, platform: true, url: true },
    orderBy: { id: 'asc' },
  },
  seasons: {
    select: {
      id: true,
      seasonNumber: true,
      episodeCount: true,
      episodes: {
        select: {
          id: true,
          episodeNumber: true,
          title: true,
          embedUrl: true,
          durationSeconds: true,
        },
        orderBy: { episodeNumber: 'asc' },
      },
    },
    orderBy: { seasonNumber: 'asc' },
  },
} satisfies Prisma.SeriesSelect;

/** Series per query: bounds the Worker's peak memory (128 MB per isolate)
 *  for libraries with hundreds of series and thousands of episodes, and
 *  keeps each `in` list under D1's parameter limit (see d1-lists.ts). */
const WATCHING_SERIES_BATCH = D1_LIST_CHUNK;
/** Batches in flight: each is ~5 sequential D1 round trips, so a library of
 *  hundreds of series waits for a third of them. Only the summary of a batch
 *  stays in memory, so peak memory is this many batches, not the library. */
const WATCHING_BATCHES_AT_ONCE = 3;

/** Personal library; only explicit series tracking records belong here. */
export async function getWatchingLibrary(
  userId: string,
  scope: 'active' | 'all' = 'active'
) {
  const rows = await prisma.viewStatus.findMany({
    where: {
      ...(scope === 'active'
        ? { status: { in: ['VIENDO', 'RETOMAR'] as const } }
        : {}),
      seriesId: { not: null },
      userId: userId,
    },
    select: {
      id: true,
      status: true,
      lastWatchedAt: true,
      updatedAt: true,
      seriesId: true,
    },
    orderBy: {
      lastWatchedAt: 'desc', // Ordenar por última vez vista
    },
  });

  // Las fichas se piden de a tandas y en serie, y de cada tanda solo sale un
  // resumen con el progreso ya calculado: los capitulos (miles en una
  // biblioteca grande, ej. 777 series y ~7.000 capitulos) nunca se juntan
  // todos en memoria ni viajan al cliente. El cajon de una serie los pide
  // aparte (getWatchingSeasons).
  const seriesIds = rows.flatMap((row) =>
    row.seriesId === null ? [] : [row.seriesId]
  );
  const summaries = new Map<number, WatchingItem['series']>();
  const [batches, watched] = await Promise.all([
    watchingBatches(seriesIds),
    watchedEpisodeIds(userId),
  ]);
  await mapWithConcurrency(batches, WATCHING_BATCHES_AT_ONCE, async (batch) => {
    const found = new Map(
      (
        await prisma.series.findMany({
          where: { id: { in: batch } },
          select: WATCHING_SERIES_SELECT,
        })
      ).map((series) => [series.id, series])
    );
    // Para el boton "Seguir viendo" en /watching: si la serie tiene algun
    // episodio mirable propio, se puede retomar directo en /ver sin pasar
    // por la ficha. Una ficha curada sin video propio abre su aporte
    // vinculado solo si los dos estan en la lista (mergeLinkedAportes, por
    // eso los dos caen en la misma tanda); si no, la tarjeta ofrece los
    // links oficiales de "Donde ver".
    const detailed = batch.flatMap((id) => {
      const series = found.get(id);
      if (!series) return [];
      return [
        {
          series: {
            ...series,
            hasWatchableEpisode: series.seasons.some((season) =>
              season.episodes.some(isWatchableEpisode)
            ),
          },
        },
      ];
    });
    for (const { series } of mergeLinkedAportes(detailed)) {
      const { seasons, ...summary } = series;
      summaries.set(series.id, {
        ...summary,
        progress: computeWatchingProgress({
          seasons: withWatchedEpisodes(seasons, watched),
        }),
      });
    }
  });

  return rows.flatMap(({ seriesId, ...item }) => {
    const series = seriesId === null ? undefined : summaries.get(seriesId);
    return series ? [{ ...item, series }] : [];
  });
}

/**
 * Tandas de WATCHING_SERIES_BATCH series donde un aporte vinculado cae
 * siempre junto a su ficha curada, para que mergeLinkedAportes los vea a
 * los dos.
 */
async function watchingBatches(seriesIds: number[]): Promise<number[][]> {
  const inLibrary = new Set(seriesIds);
  const links = await findInChunks(seriesIds, (chunk) =>
    prisma.series.findMany({
      where: {
        id: { in: chunk },
        origin: 'USER_EMBED',
        linkedSeriesId: { not: null },
      },
      select: { id: true, linkedSeriesId: true },
    })
  );
  const groupOf = new Map(
    links.flatMap(({ id, linkedSeriesId }) =>
      linkedSeriesId !== null && inLibrary.has(linkedSeriesId)
        ? [[id, linkedSeriesId] as const]
        : []
    )
  );
  const groups = new Map<number, number[]>();
  for (const id of seriesIds) {
    const key = groupOf.get(id) ?? id;
    groups.set(key, [...(groups.get(key) ?? []), id]);
  }
  const batches: number[][] = [];
  let current: number[] = [];
  for (const group of groups.values()) {
    if (current.length + group.length > WATCHING_SERIES_BATCH) {
      batches.push(current);
      current = [];
    }
    current.push(...group);
  }
  if (current.length > 0) batches.push(current);
  return batches;
}

/** Series en "Viendo" con su progreso en capitulos, para el perfil. Los
 *  capitulos se leen de a tandas y solo queda el resumen (ver
 *  getWatchingLibrary). */
export async function getWatchingNow(userId: string) {
  const rows = await prisma.viewStatus.findMany({
    where: { userId, status: 'VIENDO', seriesId: { not: null } },
    orderBy: { lastWatchedAt: 'desc' },
    select: {
      seriesId: true,
      lastWatchedAt: true,
      series: {
        select: {
          id: true,
          title: true,
          origin: true,
          catalogScope: true,
          imageUrl: true,
          imageThumbUrl: true,
          year: true,
          type: true,
          country: { select: { name: true } },
        },
      },
    },
  });
  const seriesIds = rows.flatMap((row) =>
    row.seriesId === null ? [] : [row.seriesId]
  );
  const progress = new Map<number, WatchingProgress>();
  const watched = seriesIds.length
    ? await watchedEpisodeIds(userId)
    : new Set<number>();
  for (let i = 0; i < seriesIds.length; i += WATCHING_SERIES_BATCH) {
    const batch = seriesIds.slice(i, i + WATCHING_SERIES_BATCH);
    const seasons = await prisma.season.findMany({
      where: { seriesId: { in: batch } },
      select: {
        seriesId: true,
        id: true,
        seasonNumber: true,
        episodeCount: true,
        episodes: {
          select: {
            id: true,
            episodeNumber: true,
            title: true,
          },
          orderBy: { episodeNumber: 'asc' },
        },
      },
      orderBy: [{ seriesId: 'asc' }, { seasonNumber: 'asc' }],
    });
    for (const id of batch) {
      progress.set(
        id,
        computeWatchingProgress({
          seasons: withWatchedEpisodes(
            seasons.filter((season) => season.seriesId === id),
            watched
          ),
        })
      );
    }
  }
  return rows.flatMap(({ seriesId, lastWatchedAt, series }) => {
    const summary = seriesId === null ? undefined : progress.get(seriesId);
    return series && summary
      ? [{ seriesId, lastWatchedAt, series, progress: summary }]
      : [];
  });
}

/** Temporadas y capitulos de una serie de la biblioteca, para el cajon de
 *  "Mi seguimiento". El estado de cada capitulo lo trae
 *  SeriesUserStatusProvider. */
export async function getWatchingSeasons(seriesId: number) {
  return prisma.season.findMany({
    where: { seriesId },
    select: {
      id: true,
      seasonNumber: true,
      episodes: {
        select: { id: true, episodeNumber: true, title: true },
        orderBy: { episodeNumber: 'asc' },
      },
    },
    orderBy: { seasonNumber: 'asc' },
  });
}

export async function getWatchingPreferences(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { watchingPreferences: true },
  });
  return user.watchingPreferences === null
    ? null
    : readWatchingPreferences(user.watchingPreferences);
}

/** Field-level changes are serialized so two devices cannot erase each other's pins. */
export async function saveWatchingPreferences(
  userId: string,
  input: { initial: WatchingPreferences } | { change: WatchingPreferenceChange }
) {
  // Dos dispositivos a la vez no se pisan los fijados: de a uno por usuario.
  return withLease(`watching-preferences:${userId}`, async () => {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { watchingPreferences: true },
    });
    const current = readWatchingPreferences(user.watchingPreferences);
    if ('initial' in input && user.watchingPreferences !== null) return current;
    const next =
      'initial' in input
        ? input.initial
        : applyPreferenceChange(current, input.change);
    // Only pin series already present in this account's library.
    const owned = await findInChunks(next.pinned, (chunk) =>
      prisma.viewStatus.findMany({
        where: { userId, seriesId: { in: chunk } },
        select: { seriesId: true },
      })
    );
    const ids = new Set(owned.map((row) => row.seriesId));
    next.pinned = next.pinned.filter((id) => ids.has(id));
    await prisma.user.update({
      where: { id: userId },
      data: { watchingPreferences: { ...next } },
      select: { id: true },
    });
    return next;
  });
}

/** Private, date-scoped statistics. Fetch all sibling parts of matching seasons,
 * including unwatched ones; filtering the nested episodes would overcount. */
export async function getTrackingInsights(
  userId: string,
  days: InsightsPeriod,
  now = new Date()
) {
  const seriesSelect = {
    id: true,
    title: true,
    origin: true,
    catalogScope: true,
    type: true,
    format: true,
    country: { select: { id: true, name: true, code: true } },
    genres: { select: { genre: { select: { id: true, name: true } } } },
  } as const;
  const { previousStart } = insightsRange(days, now);
  const dated = {
    userId,
    status: 'VISTA' as const,
    watchedDate: { gte: previousStart, lte: now },
  };
  const [seasons, completions, unknownDates] = await Promise.all([
    prisma.season.findMany({
      where: { episodes: { some: { viewStatus: { some: dated } } } },
      select: {
        seasonNumber: true,
        series: {
          select: seriesSelect,
        },
        episodes: {
          select: {
            id: true,
            episodeNumber: true,
            title: true,
            duration: true,
            durationSeconds: true,
            viewStatus: {
              where: { userId },
              select: { status: true, watchedDate: true },
            },
          },
        },
      },
    }),
    prisma.viewStatus.findMany({
      where: { ...dated, seriesId: { not: null } },
      select: {
        watchedDate: true,
        series: {
          select: seriesSelect,
        },
      },
    }),
    prisma.viewStatus.count({
      where: {
        userId,
        status: 'VISTA',
        AND: [
          { OR: [{ seriesId: { not: null } }, { episodeId: { not: null } }] },
          { OR: [{ watchedDate: null }, { watchedDate: { gt: now } }] },
        ],
      },
    }),
  ]);
  const items = new Map<number, InsightSeries>();
  for (const season of seasons) {
    const series = season.series;
    const item = items.get(series.id) ?? {
      id: series.id,
      title: series.title,
      href: getContentUrl(series),
      completedDate: null,
      episodes: [],
      metadata: {
        country: series.country,
        genres: series.genres.map(({ genre }) => genre),
        type: series.type,
        format: series.format,
      },
    };
    item.episodes.push(
      ...season.episodes.map((ep) => ({
        id: ep.id,
        title: ep.title,
        episodeNumber: ep.episodeNumber,
        seasonNumber: season.seasonNumber,
        duration: ep.duration,
        durationSeconds: ep.durationSeconds,
        watched: ep.viewStatus[0]?.status === 'VISTA',
        watchedDate: ep.viewStatus[0]?.watchedDate ?? null,
      }))
    );
    items.set(series.id, item);
  }
  for (const completion of completions) {
    if (!completion.series) continue;
    const series = completion.series;
    const item = items.get(series.id) ?? {
      id: series.id,
      title: series.title,
      href: getContentUrl(series),
      completedDate: null,
      episodes: [],
      metadata: {
        country: series.country,
        genres: series.genres.map(({ genre }) => genre),
        type: series.type,
        format: series.format,
      },
    };
    item.completedDate = completion.watchedDate;
    items.set(series.id, item);
  }
  return { ...aggregateInsights([...items.values()], days, now), unknownDates };
}

// Public discussion discovery. Hidden works disappear from lists and direct links.
export const {
  getCommunityAccountExport,
  deleteAccountWithCommunity,
  getRecommendationList,
  getRecommendationLists,
  createRecommendationList,
  updateRecommendationList,
  publishRecommendationList,
  deleteRecommendationList,
  getCommunityProfileSettings,
  saveCommunityProfile,
  setCommunityPrompt,
  getPublicCommunityProfile,
  setCommunityBlock,
  getCommunityBlocks,
  communityPublicAuthorWhere,
  getCommunitySettings,
} = createCommunityLibraryRepository(prisma, PUBLIC_REVIEW_SERIES);

export const {
  reportCommunityContent,
  getCommunityModerationQueue,
  moderateCommunityReport,
  saveCommunitySettings,
} = createCommunityModerationRepository(
  prisma,
  PUBLIC_REVIEW_SERIES,
  communityPublicAuthorWhere
);

export const { restoreCommunityBackup } = createCommunityBackupRepository(
  prisma,
  PUBLIC_REVIEW_SERIES
);

const communityTopicWhere: Prisma.CommunityTopicWhereInput = {
  visibility: 'PUBLIC',
  moderationHidden: false,
  OR: [{ seriesId: null }, { series: PUBLIC_REVIEW_SERIES }],
};
function publicCommunityTopicWhere(
  viewerId?: string
): Prisma.CommunityTopicWhereInput {
  return {
    AND: [
      communityTopicWhere,
      {
        OR: [{ userId: null }, { user: communityPublicAuthorWhere(viewerId) }],
      },
    ],
  };
}
function publicCommunityReplyWhere(
  viewerId?: string
): Prisma.CommunityReplyWhereInput {
  return {
    moderationHidden: false,
    OR: [{ userId: null }, { user: communityPublicAuthorWhere(viewerId) }],
  };
}
export const {
  setCommunityFollow,
  markCommunityRead,
  editCommunityTopic,
  getCommunityReplyRecipients,
  saveCommunityRecommendation,
} = createCommunityConversationsRepository(
  prisma,
  PUBLIC_REVIEW_SERIES,
  publicCommunityTopicWhere,
  communityPublicAuthorWhere
);
const communityAuthorSelect = {
  id: true,
  name: true,
  nickname: true,
  image: true,
  communityProfile: {
    select: {
      publicId: true,
      displayName: true,
      published: true,
      moderationHidden: true,
      showAvatar: true,
    },
  },
} as const;
const communityTopicInclude = {
  user: { select: communityAuthorSelect },
  series: {
    select: {
      id: true,
      title: true,
      origin: true,
      catalogScope: true,
      imageUrl: true,
      imageThumbUrl: true,
    },
  },
  episode: {
    select: {
      id: true,
      episodeNumber: true,
      season: { select: { seasonNumber: true } },
    },
  },
  _count: { select: { replies: true } },
} satisfies Prisma.CommunityTopicInclude;
type CommunityRow = Prisma.CommunityTopicGetPayload<{
  include: typeof communityTopicInclude;
}>;
function communityAuthor(
  user: Prisma.UserGetPayload<{ select: typeof communityAuthorSelect }> | null
) {
  if (!user) return null;
  const profile = user.communityProfile;
  const visible = profile?.published && !profile.moderationHidden;
  return {
    id: user.id,
    name: visible ? profile.displayName : formatPublicName(user),
    image: visible && profile.showAvatar ? user.image : null,
    profileId: visible ? profile.publicId : null,
  };
}
function communityTopicCard(row: CommunityRow): CommunityTopicItem {
  return {
    id: row.id,
    kind: row.kind,
    title: row.hasSpoilers ? null : row.title,
    excerpt: row.hasSpoilers ? null : communityExcerpt(row.body),
    hasSpoilers: row.hasSpoilers,
    closed: row.closed,
    createdAt: row.createdAt.toISOString(),
    author: communityAuthor(row.user),
    series: row.series
      ? {
          id: row.series.id,
          title: row.series.title,
          origin: row.series.origin,
          catalogScope: row.series.catalogScope,
          imageUrl: cardImageUrl(row.series),
        }
      : null,
    episode: row.episode
      ? {
          id: row.episode.id,
          episodeNumber: row.episode.episodeNumber,
          seasonNumber: row.episode.season.seasonNumber,
        }
      : null,
    replyCount: row._count.replies,
  };
}
export async function getCommunityTopics(
  page = 1,
  search = '',
  filter: CommunityFilter = 'all',
  viewerId?: string,
  scope?: { seriesId: number; episodeId?: number }
) {
  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    page > 10000 ||
    search.length > 100
  )
    throw new CommunityError(400, 'invalid');
  const rows = await prisma.communityTopic.findMany({
    where: {
      AND: [
        publicCommunityTopicWhere(viewerId),
        scope
          ? {
              seriesId: scope.seriesId,
              ...(scope.episodeId ? { episodeId: scope.episodeId } : {}),
            }
          : {},
        filter === 'unanswered'
          ? {
              closed: false,
              replies: { none: publicCommunityReplyWhere(viewerId) },
            }
          : filter === 'all'
            ? {}
            : { kind: filter },
        search
          ? {
              OR: [
                {
                  hasSpoilers: false,
                  title: { contains: search },
                },
                {
                  series: { title: { contains: search } },
                },
              ],
            }
          : {},
      ],
    },
    include: {
      ...communityTopicInclude,
      _count: {
        select: { replies: { where: publicCommunityReplyWhere(viewerId) } },
      },
    },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: 21,
    skip: (page - 1) * 20,
  });
  return {
    items: rows.slice(0, 20).map(communityTopicCard),
    hasNext: rows.length > 20,
  };
}
export async function getCommunityMetrics(viewerId?: string) {
  const author = {
    ...communityPublicAuthorWhere(viewerId),
    ...COMMUNITY_MEMBER,
  };
  const topicWhere: Prisma.CommunityTopicWhereInput = {
    AND: [
      publicCommunityTopicWhere(viewerId),
      { OR: [{ userId: null }, { user: author }] },
    ],
  };
  const [conversations, replies, lists, unansweredRequests] = await Promise.all(
    [
      prisma.communityTopic.count({ where: topicWhere }),
      prisma.communityReply.count({
        where: {
          moderationHidden: false,
          topic: topicWhere,
          OR: [{ userId: null }, { user: author }],
        },
      }),
      prisma.recommendationList.count({
        where: { visibility: 'PUBLIC', moderationHidden: false, user: author },
      }),
      prisma.communityTopic.count({
        where: {
          AND: [
            topicWhere,
            {
              kind: { in: ['REVIEW_REQUEST', 'RECOMMENDATION'] },
              closed: false,
              replies: { none: publicCommunityReplyWhere(viewerId) },
            },
          ],
        },
      }),
    ]
  );
  return { conversations, replies, lists, unansweredRequests };
}

export async function getPersonalCommunityTopics(
  userId: string,
  view: 'own' | 'drafts' | 'following' = 'own',
  page = 1
) {
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000)
    throw new CommunityError(400, 'invalid');
  const repliesWhere = publicCommunityReplyWhere(userId);
  const rows = await prisma.communityTopic.findMany({
    where:
      view === 'following'
        ? {
            AND: [
              publicCommunityTopicWhere(userId),
              { follows: { some: { userId } } },
            ],
          }
        : { userId, ...(view === 'drafts' ? { visibility: 'PRIVATE' } : {}) },
    include: {
      ...communityTopicInclude,
      _count: { select: { replies: { where: repliesWhere } } },
      replies: {
        where: {
          AND: [
            repliesWhere,
            { OR: [{ userId: null }, { userId: { not: userId } }] },
          ],
        },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 1,
        select: { createdAt: true, userId: true },
      },
      follows: {
        where: { userId },
        select: { lastReadAt: true, muted: true },
        take: 1,
      },
    },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: 21,
    skip: (page - 1) * 20,
  });
  return {
    items: rows.slice(0, 20).map((row) => ({
      ...communityTopicCard(row),
      visibility: row.visibility,
      moderationHidden: row.moderationHidden,
      unread: !!(
        row.follows[0] &&
        row.replies[0] &&
        row.replies[0].userId !== userId &&
        row.replies[0].createdAt > row.follows[0].lastReadAt
      ),
      muted: row.follows[0]?.muted ?? false,
    })),
    hasNext: rows.length > 20,
  };
}

export async function getCommunityTopic(
  id: number,
  page = 1,
  viewerId?: string
): Promise<CommunityTopicDetail | null> {
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000)
    throw new CommunityError(400, 'invalid');
  const row = await prisma.communityTopic.findFirst({
    where: {
      id,
      OR: [
        publicCommunityTopicWhere(viewerId),
        ...(viewerId ? [{ userId: viewerId }] : []),
      ],
    },
    include: {
      ...communityTopicInclude,
      _count: {
        select: { replies: { where: publicCommunityReplyWhere(viewerId) } },
      },
      replies: {
        // Su autor sigue viendo una respuesta ocultada por moderacion, marcada.
        where: viewerId
          ? {
              OR: [
                publicCommunityReplyWhere(viewerId),
                { userId: viewerId, moderationHidden: true },
              ],
            }
          : publicCommunityReplyWhere(),
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * 30,
        take: 31,
        include: { user: { select: communityAuthorSelect } },
      },
      follows: {
        where: { userId: viewerId ?? '' },
        select: { notify: true, muted: true },
        take: 1,
      },
    },
  });
  if (!row) return null;
  const recommendedIds = row.replies
    .slice(0, 30)
    .flatMap((reply) =>
      reply.recommendedSeriesId ? [reply.recommendedSeriesId] : []
    );
  const recommendedSeries = recommendedIds.length
    ? await prisma.series.findMany({
        where: { id: { in: recommendedIds }, ...PUBLIC_REVIEW_SERIES },
        select: communityTopicInclude.series.select,
      })
    : [];
  const recommendations = new Map(
    recommendedSeries.map((series) => [
      series.id,
      {
        id: series.id,
        title: series.title,
        origin: series.origin,
        catalogScope: series.catalogScope,
        imageUrl: cardImageUrl(series),
      },
    ])
  );
  return {
    ...communityTopicCard(row),
    visibility: row.visibility,
    updatedAt: row.updatedAt.toISOString(),
    moderationHidden: row.moderationHidden,
    follow: row.follows[0] ?? null,
    title: row.title,
    body: row.body,
    replies: row.replies.slice(0, 30).map((reply) => ({
      recommendedSeries: reply.recommendedSeriesId
        ? (recommendations.get(reply.recommendedSeriesId) ?? null)
        : null,
      id: reply.id,
      body: reply.body,
      hasSpoilers: reply.hasSpoilers,
      moderationHidden: reply.moderationHidden,
      createdAt: reply.createdAt.toISOString(),
      author: communityAuthor(reply.user),
    })),
    hasMore: row.replies.length > 30,
  };
}
export async function searchCommunitySeries(search: string) {
  if (search.trim().length < 2 || search.length > 100) return [];
  const rows = await prisma.series.findMany({
    where: {
      ...PUBLIC_REVIEW_SERIES,
      title: { contains: search.trim() },
    },
    select: { id: true, title: true, origin: true, catalogScope: true },
    take: 15,
    orderBy: { title: 'asc' },
  });
  return rows;
}
export async function getCommunityConversationContext(
  seriesId: number,
  episodeId?: number
) {
  const series = await prisma.series.findFirst({
    where: { id: seriesId, ...PUBLIC_REVIEW_SERIES },
    select: communityTopicInclude.series.select,
  });
  if (!series) return null;
  const episode = episodeId
    ? await prisma.episode.findFirst({
        where: { id: episodeId, season: { seriesId } },
        select: {
          id: true,
          episodeNumber: true,
          season: { select: { seasonNumber: true } },
        },
      })
    : null;
  if (episodeId && !episode) return null;
  return { series: { ...series, imageUrl: cardImageUrl(series) }, episode };
}
export async function getCommunityEpisodes(seriesId: number) {
  return prisma.episode.findMany({
    where: { season: { seriesId, series: PUBLIC_REVIEW_SERIES } },
    select: {
      id: true,
      episodeNumber: true,
      title: true,
      season: { select: { seasonNumber: true } },
    },
    orderBy: [{ season: { seasonNumber: 'asc' } }, { episodeNumber: 'asc' }],
  });
}
/** Runs a community write with this account's submissions serialized, so
 *  concurrent requests cannot bypass the hourly limit. */
function communityWrite<T>(
  userId: string,
  topic: boolean,
  write: (tx: AppTransactionClient) => Promise<T>
) {
  return withLease(`community:${userId}`, async (tx) => {
    await communityWriteLimit(tx, userId, topic);
    return write(tx);
  });
}
async function communityWriteLimit(
  tx: AppTransactionClient,
  userId: string,
  topic: boolean
) {
  if (
    !(await tx.user.findFirst({
      where: { id: userId, banned: false },
      select: { id: true },
    }))
  )
    throw new CommunityError(403, 'unavailable');
  const where = { userId, createdAt: { gte: new Date(Date.now() - 3600000) } };
  const count = topic
    ? await tx.communityTopic.count({ where })
    : await tx.communityReply.count({ where });
  if (count >= (topic ? 5 : 30)) throw new CommunityError(429, 'rateLimit');
}
export async function createCommunityTopic(
  userId: string,
  input: CommunityTopicInput,
  notifyReplies = false
) {
  return communityWrite(userId, true, async (tx) => {
    const config = await tx.communitySettings.findUnique({ where: { id: 1 } });
    if (config?.conversationsEnabled === false)
      throw new CommunityError(403, 'paused');
    if (
      input.seriesId &&
      !(await tx.series.findFirst({
        where: { id: input.seriesId, ...PUBLIC_REVIEW_SERIES },
        select: { id: true },
      }))
    )
      throw new CommunityError(404, 'unavailable');
    if (
      input.episodeId &&
      !(await tx.episode.findFirst({
        where: { id: input.episodeId, season: { seriesId: input.seriesId! } },
        select: { id: true },
      }))
    )
      throw new CommunityError(400, 'invalid');
    const topic = await tx.communityTopic.create({
      data: { ...input, userId },
      select: { id: true },
    });
    // Quien pregunta elige en el formulario si quiere enterarse de las respuestas.
    if (notifyReplies)
      await tx.communityFollow.create({
        data: { userId, topicId: topic.id, notify: true },
      });
    return topic;
  });
}
export async function replyToCommunityTopic(
  topicId: number,
  userId: string,
  body: string,
  hasSpoilers: boolean,
  recommendedSeriesId: number | null = null
) {
  return communityWrite(userId, false, async (tx) => {
    if (
      (await tx.communitySettings.findUnique({ where: { id: 1 } }))
        ?.conversationsEnabled === false
    )
      throw new CommunityError(403, 'paused');
    const topic = await tx.communityTopic.findFirst({
      where: { id: topicId, ...publicCommunityTopicWhere(userId) },
      select: { id: true, closed: true, userId: true },
    });
    if (!topic) throw new CommunityError(404, 'unavailable');
    if (topic.closed) throw new CommunityError(409, 'closed');
    if (
      recommendedSeriesId &&
      !(await tx.series.findFirst({
        where: { id: recommendedSeriesId, ...PUBLIC_REVIEW_SERIES },
        select: { id: true },
      }))
    )
      throw new CommunityError(404, 'unavailable');
    const reply = await tx.communityReply.create({
      data: { topicId, userId, body, hasSpoilers, recommendedSeriesId },
      select: { id: true },
    });
    return { id: reply.id, ownerId: topic.userId };
  });
}
export async function manageCommunityTopic(
  id: number,
  userId: string,
  closed?: boolean
) {
  const where = { id, userId };
  const result =
    closed === undefined
      ? await prisma.communityTopic.deleteMany({ where })
      : await prisma.communityTopic.updateMany({ where, data: { closed } });
  if (!result.count) throw new CommunityError(404, 'unavailable');
}
export async function deleteCommunityReply(
  topicId: number,
  replyId: number,
  userId: string
) {
  const result = await prisma.communityReply.deleteMany({
    where: { id: replyId, topicId, userId },
  });
  if (!result.count) throw new CommunityError(404, 'unavailable');
}

export const {
  requireSupportOwner,
  getSupportAdmin,
  getSupportPublic,
  mutateSupport,
} = createSupportRepository(prisma);

// Tablero interno de tareas del equipo (/admin/feedback).
export const {
  getTeamTask,
  listBoardTasks,
  listTeamTasksPage,
  listTeamMembers,
  listEpics,
  createTeamTask,
  updateTeamTask,
  addTeamTaskComment,
} = createTeamTaskRepository(prisma);

// ============================================
// RECOMENDACIONES ("Si te gusto esta" / "Para vos")
// ============================================

/** Solo el catalogo curado publico, y nunca +18: una recomendacion no puede
 *  ser la puerta de entrada a una ficha con compuerta. */
const RECOMMENDABLE_SERIES_WHERE = {
  origin: 'CURATED',
  catalogScope: 'PERSONAL',
  visibility: 'VISIBLE',
  contentRating: { not: 'ADULT18' },
} as const satisfies Prisma.SeriesWhereInput;

const RECOMMENDATION_FEATURES_SELECT = {
  tags: { select: { tagId: true } },
  genres: { select: { genreId: true } },
  actors: { select: { actorId: true } },
} as const;

interface RecommendationFeatureRows {
  tags: { tagId: number }[];
  genres: { genreId: number }[];
  actors: { actorId: number }[];
}

function toRecommendationFeatures(
  row: RecommendationFeatureRows
): RecommendationFeatures {
  return {
    tagIds: [...new Set(row.tags.map((t) => t.tagId))],
    genreIds: [...new Set(row.genres.map((g) => g.genreId))],
    // Un actor puede figurar dos veces (dos personajes).
    actorIds: [...new Set(row.actors.map((a) => a.actorId))],
  };
}

/**
 * Candidatas que comparten al menos un tag o actor con las semillas. Los
 * generos solo suman puntaje: filtrar por genero traeria casi todo el
 * catalogo para cada consulta.
 */
async function recommendFromSeeds(
  seeds: RecommendationSeed[],
  exclude: Prisma.SeriesWhereInput,
  limit: number,
  extraWhere: Prisma.SeriesWhereInput = {}
): Promise<RecommendedSeriesCard[]> {
  const hasTags = seeds.some((s) => s.tagIds.length > 0);
  const hasActors = seeds.some((s) => s.actorIds.length > 0);
  if (!hasTags && !hasActors) return [];
  // Tags y actores de las semillas por subconsulta (lista de a lo sumo
  // MAX_RECOMMENDATION_SEEDS ids): la union de sus tags y actores pasa
  // facil el limite de parametros de D1.
  const seedIds = seeds.map((s) => s.id);
  const ofSeeds = { series: { some: { seriesId: { in: seedIds } } } };

  const candidates = await prisma.series.findMany({
    where: {
      AND: [
        RECOMMENDABLE_SERIES_WHERE,
        extraWhere,
        exclude,
        {
          OR: [
            ...(hasTags ? [{ tags: { some: { tag: ofSeeds } } }] : []),
            ...(hasActors ? [{ actors: { some: { actor: ofSeeds } } }] : []),
          ],
        },
      ],
    },
    select: {
      id: true,
      title: true,
      year: true,
      type: true,
      imageUrl: true,
      imageThumbUrl: true,
      overallRating: true,
      country: { select: { name: true } },
      ...RECOMMENDATION_FEATURES_SELECT,
    },
  });

  return scoreRecommendations(
    seeds,
    candidates.map((row) => ({ ...row, ...toRecommendationFeatures(row) })),
    limit
  ).map(({ candidate, becauseOf }) => ({
    id: candidate.id,
    title: candidate.title,
    year: candidate.year,
    type: candidate.type,
    imageUrl: candidate.imageUrl,
    imageThumbUrl: candidate.imageThumbUrl,
    countryName: candidate.country?.name ?? null,
    becauseOf,
  }));
}

/**
 * "Si te gusto esta": parecidas por tags, generos y elenco. Excluye la
 * propia serie y su universo (la ficha ya lo muestra aparte). Es publico:
 * la ficha es ISR y lo hornea en el HTML.
 */
export async function getSimilarSeries(
  seriesId: number,
  limit = 8
): Promise<RecommendedSeriesCard[]> {
  const source = await prisma.series.findUnique({
    where: { id: seriesId },
    select: {
      id: true,
      title: true,
      universeId: true,
      ...RECOMMENDATION_FEATURES_SELECT,
    },
  });
  if (!source) return [];
  const results = await recommendFromSeeds(
    [
      {
        id: source.id,
        title: source.title,
        weight: 1,
        ...toRecommendationFeatures(source),
      },
    ],
    { id: { not: source.id } },
    limit,
    source.universeId
      ? {
          OR: [
            { universeId: null },
            { universeId: { not: source.universeId } },
          ],
        }
      : {}
  );
  // Una sola semilla: el "porque" es la propia ficha y no aporta.
  return results.map((card) => ({ ...card, becauseOf: null }));
}

/** Cuanto pesa cada estado de la biblioteca como semilla. */
const SEED_WEIGHTS: Partial<Record<string, number>> = {
  VISTA: 1,
  VIENDO: 1,
  RETOMAR: 0.75,
};
const FAVORITE_SEED_BONUS = 1;
const MAX_RECOMMENDATION_SEEDS = 40;

/**
 * "Para vos" en /watching: parecidas a lo que el usuario vio, sigue o
 * marco favorito, sin nada que ya tenga en la biblioteca (ni abandonadas).
 * Sin semillas, o sin parecidas, cae a lo mas seguido del sitio.
 */
export async function getRecommendationsForUser(
  userId: string,
  limit = 12
): Promise<UserRecommendations> {
  const [statuses, favorites] = await Promise.all([
    prisma.viewStatus.findMany({
      where: { userId, seriesId: { not: null } },
      select: { seriesId: true, status: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.userFavorite.findMany({
      where: { userId },
      select: { seriesId: true },
    }),
  ]);

  const favoriteIds = new Set(favorites.map((f) => f.seriesId));
  const linkedIds: number[] = [];
  const seedWeights = new Map<number, number>();
  for (const row of statuses) {
    if (row.seriesId === null) continue;
    const weight = SEED_WEIGHTS[row.status];
    if (weight && seedWeights.size < MAX_RECOMMENDATION_SEEDS) {
      seedWeights.set(row.seriesId, weight);
    }
  }
  for (const id of favoriteIds) {
    if (seedWeights.size >= MAX_RECOMMENDATION_SEEDS && !seedWeights.has(id))
      continue;
    seedWeights.set(id, (seedWeights.get(id) ?? 0) + FAVORITE_SEED_BONUS);
  }

  if (seedWeights.size > 0) {
    // Un aporte USER_EMBED cuenta como la ficha curada a la que apunta.
    const seedRows = await prisma.series.findMany({
      where: { id: { in: [...seedWeights.keys()] } },
      select: {
        id: true,
        title: true,
        linkedSeriesId: true,
        ...RECOMMENDATION_FEATURES_SELECT,
      },
    });
    for (const row of seedRows) {
      if (row.linkedSeriesId) linkedIds.push(row.linkedSeriesId);
    }
    const seeds = seedRows.map((row) => ({
      id: row.id,
      title: row.title,
      weight: seedWeights.get(row.id) ?? 1,
      ...toRecommendationFeatures(row),
    }));
    const personal = await recommendFromSeeds(
      seeds,
      notInLibrary(userId, linkedIds),
      limit
    );
    if (personal.length > 0) return { kind: 'personal', series: personal };
  }

  return {
    kind: 'popular',
    series: await getPopularSeries(notInLibrary(userId, linkedIds), limit),
  };
}

/** Series fuera de la biblioteca y los favoritos del usuario, por
 *  subconsulta: una biblioteca de cientos de series como lista de ids pasa
 *  el limite de parametros de D1. `linkedIds` (fichas de los aportes
 *  semilla) es corta. */
function notInLibrary(
  userId: string,
  linkedIds: number[]
): Prisma.SeriesWhereInput {
  return {
    NOT: [
      { viewStatus: { some: { userId } } },
      { favorites: { some: { userId } } },
      ...(linkedIds.length ? [{ id: { in: linkedIds } }] : []),
    ],
  };
}

/** Lo que mas gente sigue o termino. */
async function getPopularSeries(
  exclude: Prisma.SeriesWhereInput,
  limit: number
): Promise<RecommendedSeriesCard[]> {
  const counts = await prisma.viewStatus.groupBy({
    by: ['seriesId'],
    where: {
      status: { in: ['VIENDO', 'VISTA'] },
      seriesId: { not: null },
      series: { AND: [RECOMMENDABLE_SERIES_WHERE, exclude] },
    },
    _count: { _all: true },
    orderBy: { _count: { seriesId: 'desc' } },
    take: limit,
  });
  const ids = counts
    .map((row) => row.seriesId)
    .filter((id): id is number => id !== null);
  if (ids.length === 0) return [];
  const rows = await prisma.series.findMany({
    where: { id: { in: ids } },
    select: {
      id: true,
      title: true,
      year: true,
      type: true,
      imageUrl: true,
      imageThumbUrl: true,
      country: { select: { name: true } },
    },
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  return ids.flatMap((id) => {
    const row = byId.get(id);
    return row
      ? [
          {
            id: row.id,
            title: row.title,
            year: row.year,
            type: row.type,
            imageUrl: row.imageUrl,
            imageThumbUrl: row.imageThumbUrl,
            countryName: row.country?.name ?? null,
            becauseOf: null,
          },
        ]
      : [];
  });
}

// ============================================
// LOGROS DEL PERFIL
// ============================================

export const SHARE_CHANNELS = [
  'native',
  'copy',
  'whatsapp',
  'telegram',
] as const;
export type ShareChannel = (typeof SHARE_CHANNELS)[number];

/** Anota la primera vez que el usuario compartio una serie. Repetir el boton
 *  no suma: la fila es unica por usuario y serie. Devuelve false si la serie
 *  no existe. */
export async function recordSeriesShare(
  userId: string,
  seriesId: number,
  channel: ShareChannel
): Promise<boolean> {
  const exists = await prisma.series.findUnique({
    where: { id: seriesId },
    select: { id: true },
  });
  if (!exists) return false;
  await createManySkippingDuplicates([{ userId, seriesId, channel }], (rows) =>
    prisma.seriesShare.createMany({ data: rows })
  );
  return true;
}

/** Minutos vistos (suma de duraciones de los capitulos marcados) y cuantos
 *  de esos capitulos no tienen duracion cargada. */
export async function getWatchedTime(
  userId: string
): Promise<{ hoursWatched: number; unknownDurationVideos: number }> {
  const rows = await prisma.$queryRaw<
    Array<{ total_minutes: number | string | null; unknown_durations: number }>
  >`
    SELECT COALESCE(SUM(CASE
      WHEN e."durationSeconds" > 0 THEN e."durationSeconds" / 60.0
      WHEN e.duration > 0 THEN e.duration
      ELSE 0 END), 0) as total_minutes,
      COUNT(*) FILTER (WHERE COALESCE(e."durationSeconds", 0) <= 0
        AND COALESCE(e.duration, 0) <= 0) as unknown_durations
    FROM "ViewStatus" vs
    JOIN "Episode" e ON vs."episodeId" = e.id
    WHERE vs."userId" = ${userId}
      AND vs.status = 'VISTA'
  `;
  return {
    hoursWatched:
      Math.round((Number(rows[0]?.total_minutes ?? 0) / 60) * 10) / 10,
    unknownDurationVideos: Number(rows[0]?.unknown_durations ?? 0),
  };
}

/** Capitulos vistos en todas las series, agrupados como los muestra la
 *  ficha (groupIntoChapters). Carga todas las partes de cada serie, incluso
 *  las no vistas: filtrar filas a VISTA haria completos capitulos parciales. */
export async function countUserWatchedChapters(
  userId: string
): Promise<number> {
  const watchedIn = await prisma.series.findMany({
    where: {
      seasons: {
        some: {
          episodes: {
            some: { viewStatus: { some: { userId, status: 'VISTA' } } },
          },
        },
      },
    },
    select: { id: true },
  });
  // De a tandas: una biblioteca grande (cientos de series, miles de
  // capitulos) cargada de una vez deja al isolate del Worker al borde de su
  // limite de memoria. Cada tanda se reduce a un numero y se descarta.
  let total = 0;
  for (let i = 0; i < watchedIn.length; i += WATCHING_SERIES_BATCH) {
    const series = await prisma.series.findMany({
      where: {
        id: {
          in: watchedIn.slice(i, i + WATCHING_SERIES_BATCH).map((s) => s.id),
        },
      },
      select: {
        seasons: {
          select: {
            seasonNumber: true,
            episodes: {
              select: {
                id: true,
                episodeNumber: true,
                title: true,
                viewStatus: { where: { userId }, select: { status: true } },
              },
            },
          },
        },
      },
    });
    for (const item of series) {
      total += countWatchedChapters(
        item.seasons.flatMap((season) =>
          season.episodes.map((episode) => ({
            id: episode.id,
            episodeNumber: episode.episodeNumber,
            title: episode.title,
            seasonNumber: season.seasonNumber,
            watched: episode.viewStatus.some(
              (status) => status.status === 'VISTA'
            ),
          }))
        )
      );
    }
  }
  return total;
}

/** Public favorites exclude staff and banned accounts, like the public ranking. */
export async function getPublicFavoriteCount(seriesId: number) {
  return prisma.userFavorite.count({
    where: { seriesId, user: FAVORITE_MEMBER },
  });
}

/**
 * Borra contenido solo si nadie lo sigue: el chequeo va dentro del mismo
 * DELETE (ver tracking-preservation.ts), asi no hay ventana entre mirar y
 * borrar.
 */
export async function deleteUntrackedContent(
  target: { seriesId: number } | { seasonId: number } | { episodeId: number }
) {
  if ('seriesId' in target) {
    const series = await prisma.series.findUniqueOrThrow({
      where: { id: target.seriesId },
      select: { id: true, title: true },
    });
    await deleteSeriesIfUntracked(prisma, target.seriesId);
    return series;
  }
  if ('seasonId' in target) {
    const season = await prisma.season.findUniqueOrThrow({
      where: { id: target.seasonId },
      select: { series: { select: { id: true, title: true } } },
    });
    await deleteSeasonsIfUntracked(prisma, season.series.id, [target.seasonId]);
    return season.series;
  }
  const episode = await prisma.episode.findUniqueOrThrow({
    where: { id: target.episodeId },
    select: {
      season: { select: { series: { select: { id: true, title: true } } } },
    },
  });
  await deleteEpisodeIfUntracked(prisma, target.episodeId);
  return episode.season.series;
}

// ============================================
// BAN POR IP (layout de /admin)
// ============================================

const BANNED_IP_CACHE_TTL_MS = 30 * 60 * 1000;
const bannedIpCache = new Map<string, { banned: boolean; expiresAt: number }>();

/**
 * Si la IP esta en BannedIp. Cachea 30 min por instancia (como hacia el
 * proxy) y, si la base no responde, deja pasar: nunca bloquea por un timeout.
 */
export async function isIpBanned(ip: string): Promise<boolean> {
  const cached = bannedIpCache.get(ip);
  if (cached && cached.expiresAt > Date.now()) return cached.banned;
  try {
    const banned =
      (await prisma.bannedIp.findUnique({ where: { ip } })) !== null;
    bannedIpCache.set(ip, {
      banned,
      expiresAt: Date.now() + BANNED_IP_CACHE_TTL_MS,
    });
    return banned;
  } catch {
    return false;
  }
}

// ============================================
// GUIA DE PLATAFORMAS (/plataformas, /admin/plataformas)
// ============================================

const STREAMING_PLATFORM_ORDER = [
  { sortOrder: 'asc' as const },
  { name: 'asc' as const },
];

/** Plataformas activas, listas para /plataformas. */
export async function getStreamingPlatforms(): Promise<
  StreamingPlatformInfo[]
> {
  const rows = await prisma.streamingPlatform.findMany({
    where: { active: true },
    orderBy: STREAMING_PLATFORM_ORDER,
  });
  return rows.map(toPlatformInfo);
}

/** Todas, incluidas las ocultas, para el admin. */
export async function getStreamingPlatformsForAdmin(): Promise<
  StreamingPlatformAdmin[]
> {
  const rows = await prisma.streamingPlatform.findMany({
    orderBy: STREAMING_PLATFORM_ORDER,
  });
  return rows.map(toPlatformAdmin);
}

export async function createStreamingPlatform(
  data: StreamingPlatformInput
): Promise<StreamingPlatformAdmin> {
  return toPlatformAdmin(await prisma.streamingPlatform.create({ data }));
}

export async function updateStreamingPlatform(
  id: number,
  data: StreamingPlatformInput
): Promise<StreamingPlatformAdmin> {
  return toPlatformAdmin(
    await prisma.streamingPlatform.update({ where: { id }, data })
  );
}

export async function deleteStreamingPlatform(id: number): Promise<void> {
  await prisma.streamingPlatform.delete({ where: { id } });
}

/**
 * Promedio y cantidad de votos comunitarios reales de una serie (un voto por
 * miembro: calificacion 'general' si existe, si no el promedio de categorias),
 * alineado con COMMUNITY_RATINGS_SQL. Devuelve null si no hay votos.
 */
export async function getPublicSeriesRatingAggregate(
  seriesId: number
): Promise<{ ratingValue: number; ratingCount: number } | null> {
  const rows = await prisma.userRating.findMany({
    where: { seriesId, ...COMMUNITY },
    select: { userId: true, category: true, score: true },
  });
  if (rows.length === 0) return null;

  const byUser = new Map<
    string,
    { general: number | null; total: number; count: number }
  >();
  for (const row of rows) {
    const bucket = byUser.get(row.userId) ?? {
      general: null,
      total: 0,
      count: 0,
    };
    if (row.category === 'general') {
      bucket.general = row.score;
    }
    bucket.total += row.score;
    bucket.count += 1;
    byUser.set(row.userId, bucket);
  }

  let sum = 0;
  for (const bucket of byUser.values()) {
    sum += bucket.general ?? bucket.total / bucket.count;
  }
  const ratingCount = byUser.size;
  return {
    ratingValue: Math.round((sum / ratingCount) * 10) / 10,
    ratingCount,
  };
}

const GLOSSARY_RELATED_LIMIT = 6;

const GLOSSARY_RELATED_SELECT = {
  id: true,
  slug: true,
  term: true,
  transliteration: true,
  meaning: true,
  category: true,
} satisfies Prisma.GlossaryTermSelect;

/**
 * Terminos relacionados de una ficha: primero los enlaces editoriales
 * (GlossaryTermRelation, en su orden), despues terminos del mismo pais o
 * categoria hasta completar el bloque.
 */
async function getRelatedGlossaryTerms(term: {
  id: number;
  country: string;
  category: string;
}) {
  const links = await prisma.glossaryTermRelation.findMany({
    where: { fromTermId: term.id, toTerm: { status: 'PUBLISHED' } },
    orderBy: { sortOrder: 'asc' },
    take: GLOSSARY_RELATED_LIMIT,
    select: { toTerm: { select: GLOSSARY_RELATED_SELECT } },
  });
  const linked = links.map((link) => link.toTerm);
  const missing = GLOSSARY_RELATED_LIMIT - linked.length;
  if (missing <= 0) return linked;

  const nearby = await prisma.glossaryTerm.findMany({
    where: {
      status: 'PUBLISHED',
      id: { notIn: [term.id, ...linked.map((related) => related.id)] },
      OR: [{ country: term.country }, { category: term.category }],
    },
    orderBy: { term: 'asc' },
    take: missing,
    select: GLOSSARY_RELATED_SELECT,
  });
  return [...linked, ...nearby];
}

/**
 * Ficha individual de un termino del glosario para /glosario/[slug],
 * junto con terminos cercanos y series curadas relacionadas por tag.
 */
export async function getPublishedGlossaryTermBySlug(slug: string) {
  const term = await prisma.glossaryTerm.findFirst({
    where: { slug, status: 'PUBLISHED' },
    select: {
      id: true,
      slug: true,
      term: true,
      transliteration: true,
      country: true,
      category: true,
      meaning: true,
      context: true,
      commonMistake: true,
      examples: true,
      sourceName: true,
      sourceUrl: true,
      updatedAt: true,
      tags: {
        select: { tag: { select: { id: true, name: true } } },
      },
    },
  });
  if (!term) return null;

  const tagIds = term.tags.map((t) => t.tag.id);
  const [relatedTerms, relatedSeries] = await Promise.all([
    getRelatedGlossaryTerms(term),
    tagIds.length > 0
      ? prisma.series.findMany({
          where: {
            origin: 'CURATED',
            catalogScope: 'PERSONAL',
            visibility: 'VISIBLE',
            contentRating: { not: 'ADULT18' },
            tags: { some: { tagId: { in: tagIds } } },
          },
          orderBy: [
            { overallRating: { sort: 'desc', nulls: 'last' } },
            { year: { sort: 'desc', nulls: 'last' } },
          ],
          take: 8,
          select: {
            id: true,
            title: true,
            year: true,
            type: true,
            imageUrl: true,
            imageThumbUrl: true,
            imagePosition: true,
            overallRating: true,
            country: { select: { name: true, code: true } },
          },
        })
      : Promise.resolve([]),
  ]);

  return { term, relatedTerms, relatedSeries };
}

export interface CatalogLandingItem {
  id: number;
  title: string;
  year: number | null;
  type: string;
  overallRating: number | null;
  imageUrl: string | null;
  imageThumbUrl: string | null;
  imagePosition: string | null;
  countryName: string | null;
  countryCode: string | null;
}

/**
 * Series para las landings indexables /catalogo/pais/[slug] y
 * /catalogo/coleccion/[slug]. Excluye ADULT18 y obras ocultas.
 */
export async function getCatalogLandingItems(
  target:
    | { kind: 'country'; def: CountryLandingDef }
    | { kind: 'collection'; def: CollectionLandingDef }
): Promise<CatalogLandingItem[]> {
  let where: Prisma.SeriesWhereInput;
  const isWatchable =
    target.kind === 'collection' && target.def.linkTarget === 'ver';

  if (target.kind === 'country') {
    const { def } = target;
    where = {
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
      contentRating: { not: 'ADULT18' },
      country: {
        OR: [
          { code: { in: [def.code.toUpperCase(), def.code.toLowerCase()] } },
          { name: { in: [...def.countryNames] } },
        ],
      },
    };
  } else if (target.def.kind === 'type') {
    where = {
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
      contentRating: { not: 'ADULT18' },
      type: target.def.contentType,
    };
  } else if (target.def.kind === 'gl') {
    const glNames = ['GL', 'Girls Love', 'Yuri', 'gl', 'girls love'];
    where = {
      origin: 'CURATED',
      ...HAS_WATCHABLE_EPISODE,
      visibility: 'VISIBLE',
      contentRating: { not: 'ADULT18' },
      OR: [
        // Selección editorial de /ver sin género ni etiquetas en las fichas.
        { title: 'GAP The Series', year: 2022 },
        { title: 'Pearl Next Door', year: 2020 },
        { title: 'Pluto', year: 2024 },
        { genres: { some: { genre: { name: { in: glNames } } } } },
        { tags: { some: { tag: { name: { in: glNames } } } } },
      ],
    };
  } else if (target.def.kind === 'watchable') {
    where = {
      visibility: 'VISIBLE',
      contentRating: { not: 'ADULT18' },
      ...HAS_WATCHABLE_EPISODE,
    };
  } else {
    where = {
      origin: 'CURATED',
      catalogScope: 'PERSONAL',
      visibility: 'VISIBLE',
      contentRating: { not: 'ADULT18' },
      overallRating: { gte: 8 },
    };
  }

  const isTopRated =
    target.kind === 'collection' && target.def.kind === 'topRated';
  const orderBy: Prisma.SeriesOrderByWithRelationInput[] = isTopRated
    ? [
        { overallRating: { sort: 'desc', nulls: 'last' } },
        { year: { sort: 'desc', nulls: 'last' } },
        { title: 'asc' },
      ]
    : [
        { year: { sort: 'desc', nulls: 'last' } },
        { overallRating: { sort: 'desc', nulls: 'last' } },
        { title: 'asc' },
      ];

  const baseSelect = {
    id: true,
    title: true,
    year: true,
    type: true,
    overallRating: true,
    imageUrl: true,
    imageThumbUrl: true,
    imagePosition: true,
    country: { select: { name: true, code: true } },
  } satisfies Prisma.SeriesSelect;

  const rows = await prisma.series.findMany({
    where,
    orderBy,
    select: baseSelect,
  });

  // D1 limita los parámetros de las relaciones. Pedir solo las portadas
  // faltantes por tandas, sin arrastrar todas las temporadas del catálogo.
  const thumbnails = new Map<number, string>();
  if (isWatchable) {
    const missing = rows.filter((row) => !row.imageUrl).map((row) => row.id);
    const firstVideos = await findInChunks(missing, (ids) =>
      prisma.series.findMany({
        where: { id: { in: ids } },
        select: {
          id: true,
          seasons: {
            where: { episodes: { some: WATCHABLE_EPISODE_WHERE } },
            orderBy: { seasonNumber: 'asc' },
            take: 1,
            select: {
              episodes: {
                where: WATCHABLE_EPISODE_WHERE,
                orderBy: { episodeNumber: 'asc' },
                take: 1,
                select: { embedPlatform: true, embedUrl: true },
              },
            },
          },
        },
      })
    );
    for (const row of firstVideos) {
      const video = row.seasons[0]?.episodes[0];
      if (!video?.embedPlatform || !video.embedUrl) continue;
      const url = getAutoThumbnailUrl(
        video.embedPlatform as Platform,
        video.embedUrl
      );
      if (url) thumbnails.set(row.id, url);
    }
  }

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    year: row.year,
    type: row.type,
    overallRating: row.overallRating,
    imageUrl: row.imageUrl ?? thumbnails.get(row.id) ?? null,
    imageThumbUrl: row.imageThumbUrl,
    imagePosition: row.imagePosition,
    countryName: row.country?.name ?? null,
    countryCode: row.country?.code ?? null,
  }));
}
