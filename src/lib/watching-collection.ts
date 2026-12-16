import { groupIntoChapters } from './tracking-core';
import type { EpisodeRef } from './episode-param';
import { findNextEpisode } from './tracking-core';
import { pairLinkedChapters } from './tracking-core';
import { getSeriesUrl, getVerUrl } from './slug';

export interface WatchingWatchLink {
  id: number;
  platform: string;
  url: string;
}

export interface WatchingProgress {
  total: number;
  watched: number;
  next: {
    /** Posicion en toda la serie (no por temporada), desde 0. */
    position: number;
    chapterNumber: number;
    episodeIds: number[];
    seasonNumber: number;
    episodeNumber: number;
  } | null;
}

/** Temporadas y capitulos de una serie con el estado del usuario. Solo se
 *  cargan en el servidor de a tandas o para una serie a la vez: una
 *  biblioteca grande tiene miles de capitulos. */
export interface WatchingSeason {
  id: number;
  seasonNumber: number;
  episodeCount?: number | null;
  episodes: Array<{
    id: number;
    episodeNumber: number;
    title?: string | null;
    viewStatus?: Array<{ status: string }>;
  }>;
}

export interface WatchingSeries {
  id: number;
  title: string;
  originalTitle?: string | null;
  origin: string;
  catalogScope: string;
  year?: number | null;
  imageUrl?: string | null;
  imageThumbUrl?: string | null;
  airDays?: string | null;
  // Date en el server, string ya serializado en el cliente.
  createdAt?: Date | string | null;
  hasWatchableEpisode: boolean;
  /** Aporte USER_EMBED -> ficha curada a la que esta vinculado. */
  linkedSeriesId?: number | null;
  /** Donde abre Ver si no es la propia serie: el aporte vinculado. */
  watchTarget?: { id: number; title: string; episode: EpisodeRef | null };
  /** Enlaces oficiales ("Donde ver") para saltar a Viki, GagaOOLala, iQIYI, etc. */
  watchLinks?: WatchingWatchLink[];
  country?: { name: string } | null;
}

interface WatchingRow<S> {
  id: number;
  status: string;
  lastWatchedAt: string | null;
  /** Ultimo cambio de la fila de la serie (estado o actividad). */
  updatedAt?: Date | string;
  series: S;
}

/** Tarjeta de "Mi seguimiento": el progreso viene calculado del servidor y
 *  los capitulos se piden aparte al abrir la serie. */
export type WatchingItem = WatchingRow<
  WatchingSeries & { progress: WatchingProgress }
>;

/** Fila con todos los capitulos: solo vive en el servidor. */
export type WatchingDetailItem = WatchingRow<
  WatchingSeries & { seasons: WatchingSeason[] }
>;

export const LIBRARY_STATUSES = [
  'SIN_VER',
  'VIENDO',
  'VISTA',
  'ABANDONADA',
  'CANCELADA',
  'RETOMAR',
  'QUIERO_VER',
] as const;
export type WatchingFilter =
  | 'all'
  | 'active'
  | (typeof LIBRARY_STATUSES)[number];
export type WatchingSort = 'recent' | 'name' | 'remaining';
export interface WatchingPreferences {
  view: 'list' | 'grid';
  sort: WatchingSort;
  pinned: number[];
}
export const DEFAULT_WATCHING_PREFERENCES: WatchingPreferences = {
  view: 'list',
  sort: 'recent',
  pinned: [],
};

export function readWatchingPreferences(value: unknown): WatchingPreferences {
  const raw = value && typeof value === 'object' ? value : {};
  return {
    view: 'view' in raw && raw.view === 'grid' ? 'grid' : 'list',
    sort:
      'sort' in raw && (raw.sort === 'name' || raw.sort === 'remaining')
        ? raw.sort
        : 'recent',
    pinned:
      'pinned' in raw && Array.isArray(raw.pinned)
        ? [
            ...new Set(
              raw.pinned.filter(
                (id: unknown): id is number =>
                  typeof id === 'number' && Number.isSafeInteger(id) && id > 0
              )
            ),
          ].slice(0, 100)
        : [],
  };
}

function chapterRows(series: { seasons: WatchingSeason[] }) {
  return series.seasons.flatMap((season) =>
    season.episodes.map((episode) => ({
      ...episode,
      seasonNumber: season.seasonNumber,
      watched: episode.viewStatus?.[0]?.status === 'VISTA',
    }))
  );
}

/** Progreso en capitulos de una serie con sus capitulos cargados. */
export function computeWatchingProgress(series: {
  seasons: WatchingSeason[];
}): WatchingProgress {
  const { chapters } = groupIntoChapters(chapterRows(series));
  const watched = (chapter: (typeof chapters)[number]) =>
    chapter.episodes.every((episode) => episode.watched);
  const next = findNextEpisode(chapters, watched);
  // Si una ficha curada historica tiene season.episodeCount pero 0 filas en
  // Episode todavia, mostramos igual el total real declarado por curaduria.
  const declaredTotal = series.seasons.reduce(
    (sum, s) => sum + (s.episodeCount ?? 0),
    0
  );
  return {
    total: chapters.length > 0 ? chapters.length : declaredTotal,
    watched: chapters.filter(watched).length,
    next: next
      ? {
          position: chapters.indexOf(next),
          chapterNumber: next.number,
          episodeIds: next.episodes
            .filter((episode) => !episode.watched)
            .map((episode) => episode.id),
          seasonNumber: next.seasonNumber,
          episodeNumber: next.episodes[0].episodeNumber,
        }
      : null,
  };
}

export function watchingProgress(
  item: Pick<WatchingItem, 'series'>
): WatchingProgress {
  return item.series.progress;
}

/** Dias sin actividad a partir de los cuales se pregunta "¿La seguis viendo?". */
export const STALE_WATCHING_DAYS = 30;

/** Dias sin actividad de una serie en "Viendo"; null si no corresponde preguntar. */
export function staleWatchingDays(
  item: Pick<WatchingItem, 'status' | 'updatedAt'> & {
    lastWatchedAt: Date | string | null;
  },
  now: Date = new Date()
): number | null {
  if (item.status !== 'VIENDO') return null;
  const last = Math.max(
    new Date(item.updatedAt ?? 0).getTime() || 0,
    new Date(item.lastWatchedAt ?? 0).getTime() || 0
  );
  if (!last) return null;
  const days = Math.floor((now.getTime() - last) / 86_400_000);
  return days >= STALE_WATCHING_DAYS ? days : null;
}

/**
 * Un aporte vinculado y su ficha curada son la misma serie, y el progreso se
 * copia entre los dos (tracking.ts). Si estan los dos, queda la tarjeta de
 * la ficha y su Ver abre el aporte en el capitulo que sigue.
 */
export function mergeLinkedAportes<
  T extends Pick<WatchingDetailItem, 'series'>,
>(items: T[]): T[] {
  const byId = new Map(items.map((item) => [item.series.id, item]));
  const targets = new Map<number, WatchingSeries['watchTarget']>();
  for (const item of items) {
    const curatedId = item.series.linkedSeriesId;
    if (item.series.origin !== 'USER_EMBED' || curatedId == null) continue;
    const curated = byId.get(curatedId);
    if (
      !curated ||
      targets.has(curatedId) ||
      !item.series.hasWatchableEpisode ||
      !pairLinkedChapters(chapterRows(item.series), chapterRows(curated.series))
    )
      continue;
    const next = computeWatchingProgress(item.series).next;
    targets.set(curatedId, {
      id: item.series.id,
      title: item.series.title,
      episode: next
        ? { seasonNumber: next.seasonNumber, episodeNumber: next.episodeNumber }
        : null,
    });
  }
  const mergedAportes = new Set(
    [...targets.values()].flatMap((target) => (target ? [target.id] : []))
  );
  return items
    .filter((item) => !mergedAportes.has(item.series.id))
    .map((item) => {
      const watchTarget = targets.get(item.series.id);
      return watchTarget
        ? {
            ...item,
            series: { ...item.series, hasWatchableEpisode: true, watchTarget },
          }
        : item;
    });
}

/** A viewing-only contribution must not link to a catalog detail that returns 404. */
export function watchingDetailsUrl(item: Pick<WatchingItem, 'series'>): string {
  return item.series.origin === 'USER_EMBED'
    ? getVerUrl(item.series.id, item.series.title)
    : getSeriesUrl(item.series.id, item.series.title);
}

export function selectWatchingItems(
  items: WatchingItem[],
  search: string,
  filter: WatchingFilter,
  preferences: WatchingPreferences
): WatchingItem[] {
  const query = search.trim().toLocaleLowerCase();
  return items
    .filter(
      (item) =>
        (filter === 'all' ||
          (filter === 'active'
            ? ['VIENDO', 'RETOMAR'].includes(item.status)
            : item.status === filter)) &&
        `${item.series.title} ${item.series.originalTitle ?? ''}`
          .toLocaleLowerCase()
          .includes(query)
    )
    .sort((a, b) => {
      const pin =
        Number(preferences.pinned.includes(b.series.id)) -
        Number(preferences.pinned.includes(a.series.id));
      if (pin) return pin;
      if (preferences.sort === 'name')
        return a.series.title.localeCompare(b.series.title);
      if (preferences.sort === 'remaining') {
        const pa = watchingProgress(a);
        const pb = watchingProgress(b);
        // Unknown chapter totals should not look like zero remaining.
        return (
          (pa.total ? pa.total - pa.watched : Infinity) -
            (pb.total ? pb.total - pb.watched : Infinity) ||
          a.series.id - b.series.id
        );
      }
      return (
        (Date.parse(b.lastWatchedAt ?? '') || 0) -
          (Date.parse(a.lastWatchedAt ?? '') || 0) || a.series.id - b.series.id
      );
    });
}
