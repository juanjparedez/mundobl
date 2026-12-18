'use client';
import { CommunityWorkLink } from '@/components/community/CommunityWorkLink/CommunityWorkLink';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Tag, Tooltip, Alert, Empty, Avatar, Segmented } from 'antd';
import {
  StarFilled,
  StarOutlined,
  ArrowRightOutlined,
  ArrowLeftOutlined,
  CheckCircleFilled,
  UserOutlined,
  BankOutlined,
  PlayCircleOutlined,
  PlayCircleFilled,
  VideoCameraOutlined,
  ClockCircleOutlined,
  LockOutlined,
  CheckOutlined,
  InfoCircleOutlined,
  CommentOutlined,
  FileTextOutlined,
  EditOutlined,
  EyeOutlined,
  PushpinOutlined,
} from '@ant-design/icons';
import { signIn, useSession } from 'next-auth/react';
import { EmbedPlayer } from '@/components/common/EmbedPlayer/EmbedPlayer';
import { PlayerRecovery } from '@/components/common/PlayerRecovery/PlayerRecovery';
import { useSeriesUserStatus } from '@/components/series/SeriesUserStatusProvider';
import { useMarkEpisodes } from '@/hooks/useMarkEpisodes';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useViewerCountry } from '@/hooks/useViewerCountry';
import { availabilityOf, type Availability } from '@/lib/availability';
import type { PlaybackStatus } from '@/lib/playability';
import type { TranslationKey } from '@/i18n/messages';
import { groupIntoChapters } from '@/lib/tracking-core';
import { EmbedAttribution } from '@/components/common/EmbedAttribution/EmbedAttribution';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { getVerUrl, getSeriesUrl } from '@/lib/slug';
import { isDirectServedImageUrl } from '@/lib/image-helpers';
import { AiringAlertCta } from '@/components/series/AiringAlertCta/AiringAlertCta';
import { SeriesReactions } from '@/components/series/SeriesReactions/SeriesReactions';
import { SeriesFacts } from '@/components/series/SeriesFacts/SeriesFacts';
import { TitleSectionNav } from '@/components/series/TitleSectionNav/TitleSectionNav';
import { TitleActions } from '@/components/series/TitleActions/TitleActions';
import { TrackingPanel } from '@/components/series/TrackingPanel/TrackingPanel';
import { WatchedToggle } from '@/components/series/WatchedToggle/WatchedToggle';
import { ActivityPulse } from '@/components/series/ActivityPulse/ActivityPulse';
import { recordSeriesActivity, recordSeriesVisit } from '@/lib/activity-beacon';
import {
  outboundRel,
  withOutboundUtm,
  recordWatchLinkClick,
} from '@/lib/outbound-links';
import type { ExternalWatchLink } from '@/lib/external-watch-links';
import type { YouTubeWatchEvent } from '@/hooks/useYouTubeWatchTime';
import { DismissibleNotice } from '@/components/design-system';
import { RatingSection } from '@/components/series/RatingSection';
import { ReviewsSection } from '@/components/series/ReviewsSection/ReviewsSection';
import { CommentsSection } from '@/components/series/CommentsSection';
import { CommentsList } from '@/components/common/CommentsList';
import { EpisodeNoteModal } from '@/components/series/EpisodeNoteModal/EpisodeNoteModal';
import { useMessage } from '@/hooks/useMessage';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { readUrlParam, writeUrlParam } from '@/lib/url-state';
import {
  EPISODE_PARAM,
  findEpisodeIndex,
  formatEpisodeParam,
} from '@/lib/episode-param';

interface Episode {
  id: number;
  episodeNumber: number;
  title: string | null;
  synopsis: string | null;
  duration: number | null;
  embedUrl: string | null;
  embedPlatform: string | null;
  embedVideoId: string | null;
  embedChannelName: string | null;
  embedChannelUrl: string | null;
  playback: PlaybackStatus;
  playbackBlockedMarkets: string[];
}

interface Season {
  id: number;
  seasonNumber: number;
  title: string | null;
  episodes: Episode[];
}

interface SeriesInfo {
  id: number;
  alternatives: ExternalWatchLink[];
  title: string;
  originalTitle: string | null;
  year: number | null;
  /** Sigue en emision (`isAiringNow`): estar al dia no es terminarla. */
  airing: boolean;
  /** Dias de emision si sigue saliendo (0 = domingo); vacio si no. */
  airWeekdays: number[];
  synopsis: string | null;
  imageUrl: string | null;
  catalogScope: string;
  origin: string;
  geoRestrictedCore: boolean;
  productionCompanyName: string | null;
  submittedByName: string | null;
  // true si quien aporto es un colaborador externo (rol COLLABORATOR,
  // ej. una productora asociada) en vez de un user comun via /ver/agregar.
  submittedByIsCollaborator: boolean;
  country: { name: string; code: string | null } | null;
  tags: string[];
  genres: string[];
  directors: string[];
  actors: Array<{
    id: number;
    name: string;
    stageName?: string | null;
    imageUrl?: string | null;
  }>;
  linkedSeries: {
    id: number;
    title: string;
    imageUrl?: string | null;
  } | null;
  ratings?: Array<{
    category: string;
    score: number;
  }>;
}

const AVAILABILITY_KEY = {
  blocked_here: 'verSerie.availabilityBlockedHere',
  blocked_somewhere: 'verSerie.availabilityBlockedSomewhere',
  platform_only: 'verSerie.availabilityPlatformOnly',
  age_restricted: 'verSerie.availabilityAgeRestricted',
  removed: 'verSerie.availabilityRemoved',
} as const satisfies Record<Exclude<Availability, 'ok'>, TranslationKey>;

interface VerSerieClientProps {
  series: SeriesInfo;
  seasons: Season[];
}

/** Que es cada video. El texto lo arma badgeLabel con el idioma activo. */
export type BadgeName =
  | { kind: 'chapter'; n: number }
  | { kind: 'part'; chapter: number | null; part: number; total: number }
  | { kind: 'private'; n: number }
  | { kind: 'trailer'; chapter: number | null; n: number }
  | { kind: 'extra'; n: number }
  | { kind: 'ost'; n: number }
  | { kind: 'title'; text: string };

export interface ParsedBadge {
  name: BadgeName;
  isExtra: boolean;
  isPrivate: boolean;
  partNumber: number | null;
  partTotal: number | null;
  tagColor?: string;
  tag?: 'private' | 'trailer' | 'extra' | 'music';
}

export function parseEpisodeBadge(
  rawTitle: string | null,
  episodeNumber: number,
  seriesTitle?: string
): ParsedBadge {
  const plain = {
    isExtra: false,
    isPrivate: false,
    partNumber: null,
    partTotal: null,
  };
  if (!rawTitle)
    return { ...plain, name: { kind: 'chapter', n: episodeNumber } };

  const lower = rawTitle.toLowerCase();

  // 1. Private / Deleted videos
  if (
    lower.includes('private video') ||
    lower.includes('deleted video') ||
    lower.includes('video privado') ||
    lower.includes('private')
  ) {
    return {
      ...plain,
      name: { kind: 'private', n: episodeNumber },
      isExtra: true,
      isPrivate: true,
      tagColor: 'default',
      tag: 'private',
    };
  }

  // Extraer número de episodio explícito en el título (ej: "EP.6", "EP. 6", "EP6", "Episodio 6")
  const epMatch = rawTitle.match(
    /\b(?:ep|episodio|cap|capitulo)\.?\s*(\d{1,3})\b/i
  );
  const detectedEp = epMatch ? parseInt(epMatch[1], 10) : null;

  // Extraer parte (ej: [1/4], (1/4), 1/4, Part 1)
  const partMatch =
    rawTitle.match(/[\[\(](\d{1,2})\s*\/\s*(\d{1,2})[\]\)]/) ||
    rawTitle.match(
      /\b(?:part|parte|pt)\.?\s*(\d{1,2})(?:\s*\/\s*(\d{1,2}))?\b/i
    );

  // 2. Tráilers y Teasers
  if (
    lower.includes('trailer') ||
    lower.includes('teaser') ||
    rawTitle.includes('ตัวอย่าง')
  ) {
    return {
      ...plain,
      name: { kind: 'trailer', chapter: detectedEp, n: episodeNumber },
      isExtra: true,
      tagColor: 'orange',
      tag: 'trailer',
    };
  }

  // 3. Detrás de cámaras y especiales
  if (
    lower.includes('behind') ||
    lower.includes('special') ||
    lower.includes('beginning') ||
    lower.includes('highlight') ||
    lower.includes('interview') ||
    lower.includes('recap')
  ) {
    return {
      ...plain,
      name: { kind: 'extra', n: detectedEp || episodeNumber },
      isExtra: true,
      tagColor: 'purple',
      tag: 'extra',
    };
  }

  // 4. OST / Música
  if (
    lower.includes('ost') ||
    lower.includes('mv') ||
    lower.includes('music video')
  ) {
    return {
      ...plain,
      name: { kind: 'ost', n: episodeNumber },
      isExtra: true,
      tagColor: 'cyan',
      tag: 'music',
    };
  }

  // 5. Partes explícitas de capítulos (ej: Cap. 8 [1/4])
  if (partMatch) {
    const part = parseInt(partMatch[1], 10);
    const total = parseInt(partMatch[2] || '4', 10);
    return {
      ...plain,
      // Sin numero en el titulo, la fila no dice que capitulo es.
      name: { kind: 'part', chapter: detectedEp, part, total },
      partNumber: part,
      partTotal: total,
    };
  }

  // (Aca vivia una regla que derivaba capitulo y parte del numero de
  //  FILA, asumiendo 4 partes por capitulo: floor((n-1)/4)+1. Se elimino
  //  porque mentia. A un video "EP.2 [1/4]" guardado en la fila 5 le
  //  ponia "Capitulo 5 · Parte 0", y a los extras en tailandes (detras
  //  de camara, reacciones) les inventaba un numero de capitulo
  //  inexistente. Ademas divide de a 4 siempre, asi que erraba tambien
  //  con los capitulos partidos en 5.
  //
  //  La numeracion tiene que salir del titulo del video, que es el unico
  //  lugar donde el dato es real. Si un titulo no la trae, se arregla en
  //  la fuente con scripts/backfill-episode-titles.ts, que lo va a
  //  buscar a YouTube. Sin marcador, se muestra el titulo tal cual
  //  (regla 8) en vez de fabricar una numeracion.)

  // 7. Solo capítulo
  if (detectedEp) return { ...plain, name: { kind: 'chapter', n: detectedEp } };

  // 8. Limpieza de títulos repetitivos con el nombre de la serie o solo tailandés
  const isAllThai = /^[\u0E00-\u0E7F\s\W\d]+$/.test(rawTitle);
  const isRepeatedSeriesTitle =
    seriesTitle &&
    rawTitle.toLowerCase().includes(seriesTitle.toLowerCase().slice(0, 8));

  if (isAllThai || isRepeatedSeriesTitle)
    return { ...plain, name: { kind: 'chapter', n: episodeNumber } };

  return {
    ...plain,
    name: {
      kind: 'title',
      text: rawTitle.length > 35 ? `${rawTitle.slice(0, 32)}...` : rawTitle,
    },
  };
}

type Translate = ReturnType<typeof useLocale>['t'];

const BADGE_TAG_KEY = {
  private: 'verSerie.tagPrivate',
  trailer: 'verSerie.tagTrailer',
  extra: 'verSerie.tagExtra',
  music: 'verSerie.tagMusic',
} as const satisfies Record<NonNullable<ParsedBadge['tag']>, TranslationKey>;

function badgeLabel(name: BadgeName, t: Translate): string {
  switch (name.kind) {
    case 'chapter':
      return t('verSerie.chapterTitle', { n: name.n });
    case 'part': {
      const part = t('verSerie.partLabel', { n: name.part, total: name.total });
      return name.chapter
        ? `${t('verSerie.chapterTitle', { n: name.chapter })} · ${part}`
        : part;
    }
    case 'private':
      return t('verSerie.privateVideo', { n: name.n });
    case 'trailer':
      return name.chapter
        ? t('verSerie.trailerChapter', { n: name.chapter })
        : t('verSerie.trailerNumber', { n: name.n });
    case 'extra':
      return t('verSerie.extraNumber', { n: name.n });
    case 'ost':
      return t('verSerie.ostNumber', { n: name.n });
    case 'title':
      return name.text;
  }
}

function getYouTubeThumbnail(
  videoId: string | null | undefined
): string | null {
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
}

const PLAYER_PIN_KEY = 'mundobl.playerPinned';
const PLAYER_PIN_EVENT = 'mundobl:player-pin-changed';
let inMemoryPlayerPin: boolean | undefined;

function readPlayerPin(): boolean | null {
  if (inMemoryPlayerPin !== undefined) return inMemoryPlayerPin;
  try {
    const stored = window.localStorage.getItem(PLAYER_PIN_KEY);
    return stored === 'true' ? true : stored === 'false' ? false : null;
  } catch {
    return null;
  }
}

const serverPlayerPin = (): null => null;

function subscribePlayerPin(onChange: () => void): () => void {
  window.addEventListener('storage', onChange);
  window.addEventListener(PLAYER_PIN_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(PLAYER_PIN_EVENT, onChange);
  };
}

function savePlayerPin(pinned: boolean): void {
  try {
    window.localStorage.setItem(PLAYER_PIN_KEY, String(pinned));
    inMemoryPlayerPin = undefined;
  } catch {
    // Sin storage, la eleccion sigue funcionando durante esta sesion.
    inMemoryPlayerPin = pinned;
  }
  window.dispatchEvent(new Event(PLAYER_PIN_EVENT));
}

export function VerSerieClient({ series, seasons }: VerSerieClientProps) {
  const { t } = useLocale();
  const { data: session, status } = useSession();
  const message = useMessage();
  const isAuthed = status === 'authenticated';
  const isAdmin = isAuthed && session?.user?.role === 'ADMIN';
  const isUserEmbed = series.origin === 'USER_EMBED';
  const { episodeStatus } = useSeriesUserStatus();
  const { setWatched, pendingKey, ready } = useMarkEpisodes();
  const country = useViewerCountry();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const playerPinPreference = useSyncExternalStore(
    subscribePlayerPin,
    readPlayerPin,
    serverPlayerPin
  );
  const pinnedPlayer = playerPinPreference ?? isMobile;
  const rootRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const initialAnchorAligned = useRef(false);
  const isWatched = (episodeId: number) => episodeStatus[episodeId] === 'VISTA';

  const flatEpisodes = useMemo(() => {
    return seasons.flatMap((s) =>
      s.episodes.map((e) => ({
        ...e,
        seasonId: s.id,
        seasonNumber: s.seasonNumber,
        parsed: parseEpisodeBadge(e.title, e.episodeNumber, series.title),
      }))
    );
  }, [seasons, series.title]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [playerAttempt, setPlayerAttempt] = useState(0);
  const [autoplayEpisodeId, setAutoplayEpisodeId] = useState<number | null>(
    null
  );
  const [autoMarked, setAutoMarked] = useState<{
    chapterNumber: number;
    episodeIds: number[];
  } | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'episodes' | 'extras'>(
    'all'
  );
  const [showChapterComments, setShowChapterComments] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [justMarkedChapter, setJustMarkedChapter] = useState<number | null>(
    null
  );

  // El episodio activo viaja en `?e=1x5` (temporada x episodio) para que el
  // link sea compartible y sobreviva al F5. Se resuelve DESPUES del montaje
  // —nunca en el initializer de useState— porque el HTML prerenderizado
  // siempre arranca en el primer episodio: leer la URL antes de hidratar
  // daria un markup distinto al del servidor.
  useEffect(() => {
    const syncFromUrl = () => {
      const raw = readUrlParam(EPISODE_PARAM);
      setActiveIdx(raw ? findEpisodeIndex(flatEpisodes, raw) : 0);
    };
    syncFromUrl();
    // Cada cambio de episodio agrega una entrada al historial, asi que
    // "atras" y "adelante" tienen que mover el reproductor.
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [flatEpisodes]);

  const selectEpisode = (idx: number, autoplay = false) => {
    const target = flatEpisodes[idx];
    if (!target) return;
    setActiveIdx(idx);
    setAutoplayEpisodeId(autoplay ? target.id : null);
    // `push` y no `replace`: cambiar de episodio es una navegacion desde el
    // punto de vista del usuario, y el boton "atras" tiene que devolverlo
    // al que estaba viendo.
    writeUrlParam(EPISODE_PARAM, formatEpisodeParam(target), 'push');
  };
  const [scope, setScope] = useState(series.catalogScope);
  const [movingScope, setMovingScope] = useState(false);

  const active = flatEpisodes[activeIdx];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const navigation = root.querySelector('.title-section-nav');
    const player = playerRef.current;
    const measure = () => {
      const navigationHeight = navigation?.getBoundingClientRect().height ?? 0;
      const playerIsSticky =
        pinnedPlayer ||
        (player && getComputedStyle(player).position === 'sticky');
      const playerHeight = playerIsSticky
        ? (player?.getBoundingClientRect().height ?? 0)
        : 0;
      root.style.setProperty(
        '--ver-section-nav-height',
        `${navigationHeight}px`
      );
      root.style.setProperty('--ver-pinned-player-height', `${playerHeight}px`);
    };
    const observer = new ResizeObserver(measure);
    if (navigation) observer.observe(navigation);
    if (player) observer.observe(player);
    measure();
    const frame = requestAnimationFrame(() => {
      if (initialAnchorAligned.current) return;
      initialAnchorAligned.current = true;
      const id = window.location.hash.slice(1);
      if (!id.startsWith('series-section-')) return;
      const target = document.getElementById(id);
      if (!target || !root.contains(target)) return;
      const offset = Number.parseFloat(
        getComputedStyle(target).scrollMarginTop
      );
      if (target.getBoundingClientRect().top < offset)
        target.scrollIntoView({ block: 'start' });
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pinnedPlayer, active?.id]);

  // Mismo shape que espera TrackingPanel (id/episodeNumber/title por
  // temporada), separado de `seasons` para no arrastrarle los campos de
  // embed que no necesita.
  const trackingSeasons = useMemo(
    () =>
      seasons.map((s) => ({
        seasonNumber: s.seasonNumber,
        episodes: s.episodes.map((e) => ({
          id: e.id,
          episodeNumber: e.episodeNumber,
          title: e.title,
        })),
      })),
    [seasons]
  );

  // Capitulos con sus partes, extras y videos privados. Que es un capitulo
  // lo decide groupIntoChapters: lo mismo que cuentan el seguimiento y
  // /watching.
  const { chapterGroups, extraEpisodes, privateEpisodes } = useMemo(() => {
    const { chapters, extras } = groupIntoChapters(
      flatEpisodes.map((episode, flatIndex) => ({ ...episode, flatIndex }))
    );
    const toItem = (episode: { flatIndex: number }) => ({
      flatIndex: episode.flatIndex,
      episode: flatEpisodes[episode.flatIndex],
    });

    return {
      chapterGroups: chapters.map((chapter) => ({
        seasonNumber: chapter.seasonNumber,
        chapterNumber: chapter.number,
        thumbnail:
          (chapter.episodes[0].embedPlatform === 'YouTube'
            ? getYouTubeThumbnail(chapter.episodes[0].embedVideoId)
            : null) || series.imageUrl,
        items: chapter.episodes.map(toItem),
      })),
      extraEpisodes: extras
        .filter((episode) => !episode.parsed.isPrivate)
        .map(toItem),
      privateEpisodes: extras
        .filter((episode) => episode.parsed.isPrivate)
        .map(toItem),
    };
  }, [flatEpisodes, series.imageUrl]);

  const handleMoveToCatalog = async () => {
    setMovingScope(true);
    try {
      const res = await fetch(`/api/series/${series.id}/scope`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ catalogScope: 'PERSONAL' }),
      });
      if (!res.ok)
        throw new Error(t('verSerie.couldNotMoveSeriesToCatalogError'));
      setScope('PERSONAL');
      message.success(t('verSerie.seriesMovedToPersonalCatalogSuccess'));
    } catch {
      message.error(t('verSerie.couldNotMoveSeriesToCatalogError'));
    } finally {
      setMovingScope(false);
    }
  };

  // El capitulo del video que se esta viendo, con todas sus partes. Los
  // extras no tienen: no se marcan.
  const activeChapter =
    chapterGroups.find((group) =>
      group.items.some((item) => item.flatIndex === activeIdx)
    ) ?? null;
  const activeChapterWatched =
    activeChapter?.items.every((item) => isWatched(item.episode.id)) ?? false;

  const mainIndexes = chapterGroups.flatMap((group) =>
    group.items.map((item) => item.flatIndex)
  );
  const activeMainPosition = mainIndexes.indexOf(activeIdx);
  const previousMainIndex =
    activeMainPosition > 0 ? mainIndexes[activeMainPosition - 1] : null;
  const nextMainIndex =
    activeMainPosition >= 0 && activeMainPosition < mainIndexes.length - 1
      ? mainIndexes[activeMainPosition + 1]
      : null;
  const activePartPosition =
    activeChapter?.items.findIndex((item) => item.flatIndex === activeIdx) ??
    -1;
  const nextIsNewChapter =
    nextMainIndex !== null &&
    activeChapter !== null &&
    activePartPosition === activeChapter.items.length - 1;

  useEffect(() => {
    recordSeriesVisit(series.id, 'open_ver');
  }, [series.id]);

  const handleWatchProgress = async (event: YouTubeWatchEvent) => {
    if (!active || !activeChapter) return;
    if (event === 'play_start') {
      recordSeriesActivity(series.id, 'play_start', active.id);
      return;
    }
    // Reproducido de verdad (80 % del video, sin saltos): actividad anonima.
    if (event === 'watched') recordSeriesActivity(series.id, 'view', active.id);
    if (event === 'watched' && !isWatched(active.id)) {
      const saved = await setWatched('auto', [active.id], true);
      if (saved) {
        const completesChapter = activeChapter.items.every(
          (item) => item.episode.id === active.id || isWatched(item.episode.id)
        );
        if (completesChapter) {
          setAutoMarked({
            chapterNumber: activeChapter.chapterNumber,
            episodeIds: activeChapter.items.map((item) => item.episode.id),
          });
        }
      }
    }
    if (event === 'ended') {
      const nextPart = activeChapter.items[activePartPosition + 1];
      if (nextPart) selectEpisode(nextPart.flatIndex, true);
    }
  };

  const toggleChapterWatched = () => {
    if (!activeChapter) return;
    const markingWatched = !activeChapterWatched;
    void setWatched(
      'player',
      activeChapter.items.map((item) => item.episode.id),
      markingWatched
    );
    if (markingWatched) {
      setJustMarkedChapter(activeChapter.chapterNumber);
    } else {
      setJustMarkedChapter(null);
    }
  };

  const activeChapterCode = activeChapter
    ? t('progressStepper.chapterShort', {
        season: activeChapter.seasonNumber,
        n: activeChapter.chapterNumber,
      })
    : null;
  const activeChapterFirstEpisodeId =
    activeChapter?.items[0]?.episode.id ?? active?.id ?? null;

  if (!active) {
    return <Empty description={t('verSerie.noEpisodesAvailable')} />;
  }

  const availability = (episode: Episode) =>
    availabilityOf(episode.playback, episode.playbackBlockedMarkets, country);
  const activeAvailability = availability(active);
  // El link a un capitulo +18 de YouTube es solo para usuarios logueados, y
  // su iframe tampoco se muestra: no reproduce y deja el link a la vista.
  const ageGated = activeAvailability === 'age_restricted';
  const geoIssue =
    activeAvailability === 'blocked_here' ||
    activeAvailability === 'blocked_somewhere';
  // Con el pais conocido manda el episodio: geoRestrictedCore (bloqueada en
  // todos los mercados principales) solo cuenta mientras no se sabe.
  const showGeoTip = geoIssue || (country === null && series.geoRestrictedCore);

  const extrasCount = extraEpisodes.length + privateEpisodes.length;
  const mainEpisodesCount = chapterGroups.length;

  return (
    <div
      className="ver-serie"
      ref={rootRef}
      data-player-pinned={playerPinPreference ?? undefined}
    >
      {/* Cabecera de la serie */}
      <header className="ver-serie__header">
        <div className="ver-serie__identity">
          {series.imageUrl && (
            <Image
              className="ver-serie__poster"
              src={series.imageUrl}
              alt={series.title}
              width={80}
              height={120}
              unoptimized={isDirectServedImageUrl(series.imageUrl)}
            />
          )}
          <div className="ver-serie__title-wrap">
            <h1 className="ver-serie__title">
              {series.country?.code && (
                <CountryFlag code={series.country.code} />
              )}{' '}
              {series.title}
              {series.year && (
                <span className="ver-serie__year">({series.year})</span>
              )}
            </h1>
            {series.originalTitle && (
              <p className="ver-serie__original-title">
                {series.originalTitle}
              </p>
            )}
            {series.productionCompanyName && (
              <Tag
                icon={<BankOutlined />}
                color="cyan"
                className="ver-serie__company-tag"
              >
                {series.productionCompanyName}
              </Tag>
            )}
          </div>
        </div>
        <div className="ver-serie__header-actions">
          {isUserEmbed ? (
            series.submittedByIsCollaborator ? (
              <Tag color="gold">
                {t('verSerie.contributedByCollaborator', {
                  name:
                    series.submittedByName ??
                    t('verSerie.collaboratorFallback'),
                })}
              </Tag>
            ) : (
              <Tag color="purple">
                {t('verSerie.contributedByUser', {
                  name: series.submittedByName ?? t('verSerie.userFallback'),
                })}
              </Tag>
            )
          ) : scope === 'PERSONAL' ? (
            <Tooltip title={t('verSerie.inMyPersonalCatalogTooltip')}>
              <Tag icon={<StarFilled />} color="gold">
                {t('verSerie.inMyCatalogTag')}
              </Tag>
            </Tooltip>
          ) : (
            <Tooltip title={t('verSerie.watchableOnlyTooltip')}>
              <Tag icon={<StarOutlined />} color="default">
                {t('verSerie.watchableOnlyTag')}
              </Tag>
            </Tooltip>
          )}
          {!isUserEmbed && scope === 'PERSONAL' && (
            <Link href={getSeriesUrl(series.id, series.title)} prefetch={false}>
              <Button icon={<PlayCircleOutlined />}>
                {t('verSerie.viewFullDetailsButton')}
              </Button>
            </Link>
          )}
          {series.linkedSeries && (
            <Link
              href={getSeriesUrl(
                series.linkedSeries.id,
                series.linkedSeries.title
              )}
              prefetch={false}
            >
              <Button type="primary" ghost>
                {t('verSerie.catalogPage')}
              </Button>
            </Link>
          )}
          {isAdmin && !isUserEmbed && scope === 'WATCHABLE_ONLY' && (
            <Button
              type="primary"
              icon={<StarFilled />}
              loading={movingScope}
              onClick={handleMoveToCatalog}
            >
              {t('verSerie.moveToMyCatalogButton')}
            </Button>
          )}
          {isAdmin && isUserEmbed && (
            <Link href="/admin/series/user-submitted" prefetch={false}>
              <Button>Linkear con curada (admin)</Button>
            </Link>
          )}
        </div>
        <TitleActions
          seriesId={series.id}
          title={series.title}
          path={getVerUrl(series.id, series.title)}
        />
      </header>
      <TitleSectionNav
        label={t('seriesDetail.seriesSectionsAriaLabel')}
        items={[
          {
            id: 'series-section-player',
            label: t('titleExperience.watch'),
            icon: <PlayCircleOutlined />,
          },
          {
            id: 'series-section-tracking',
            label: t('trackingPanel.title'),
            icon: <EyeOutlined />,
          },
          {
            id: 'series-section-info',
            label: t('titleExperience.about'),
            icon: <InfoCircleOutlined />,
          },
          {
            id: 'series-section-episodes',
            label: t('verSerie.episodesTitle'),
            icon: <VideoCameraOutlined />,
          },
          {
            id: 'series-section-ratings',
            label: t('seriesDetail.tabRatings'),
            icon: <StarOutlined />,
          },
          {
            id: 'series-section-reviews',
            label: t('seriesDetail.tabReviews'),
            icon: <EditOutlined />,
          },
          {
            id: 'series-section-comments',
            label: t('seriesDetail.tabComments'),
            icon: <CommentOutlined />,
          },
        ]}
      />

      {/* Quien llega desde Google no sabe que aca se mira gratis y sin
       *  cuenta: se dice una vez, arriba del reproductor. */}
      {status === 'unauthenticated' && (
        <DismissibleNotice
          id="ver-free-no-account"
          icon={<PlayCircleOutlined />}
          title={t('tracking.freeNoAccountTitle')}
          closeLabel={t('aboutContentNotice.close')}
        >
          {t('tracking.freeNoAccountBody')}
        </DismissibleNotice>
      )}

      {/* Reproductor grande */}
      <span
        id="series-section-player"
        className="ver-serie__player-anchor"
        aria-hidden="true"
      />
      {activeAvailability !== 'ok' && (
        <Alert
          type={activeAvailability === 'blocked_somewhere' ? 'info' : 'warning'}
          showIcon
          className="ver-serie__availability"
          title={t(
            ageGated && !isAuthed
              ? 'verSerie.availabilityAgeRestrictedSignIn'
              : AVAILABILITY_KEY[activeAvailability],
            { platform: active.embedPlatform || 'YouTube' }
          )}
          action={
            ageGated && !isAuthed ? (
              <Button
                size="small"
                type="primary"
                onClick={() =>
                  signIn('google', { callbackUrl: window.location.href })
                }
              >
                {t('verSerie.signInToWatch')}
              </Button>
            ) : (activeAvailability === 'platform_only' || ageGated) &&
              active.embedUrl ? (
              <a
                href={withOutboundUtm(active.embedUrl, true, {
                  medium: 'embed_player',
                  campaign: 'watch_episode',
                })}
                target="_blank"
                rel={outboundRel(true)}
                onClick={() =>
                  recordSeriesActivity(series.id, 'outbound_click', active.id)
                }
              >
                {t('episodeSource.openOn', {
                  platform: active.embedPlatform || 'YouTube',
                })}
              </a>
            ) : undefined
          }
        />
      )}

      {!ageGated && (
        <div
          ref={playerRef}
          className={`ver-serie__player-wrap${pinnedPlayer ? ' ver-serie__player-wrap--pinned' : ''}`}
        >
          <EmbedPlayer
            openLabel={t('episodeSource.openOn', {
              platform: active.embedPlatform || 'YouTube',
            })}
            key={`${active.id}:${playerAttempt}`}
            episodeId={active.id}
            seriesId={series.id}
            platform={active.embedPlatform || 'YouTube'}
            url={active.embedUrl || ''}
            videoId={active.embedVideoId}
            title={active.title || series.title}
            autoplay={autoplayEpisodeId === active.id}
            onWatchProgress={
              ['YouTube', 'Vimeo'].includes(active.embedPlatform || 'YouTube')
                ? handleWatchProgress
                : undefined
            }
          />
          <PlayerRecovery
            key={active.id}
            url={active.embedUrl || ''}
            onRetry={() => setPlayerAttempt((attempt) => attempt + 1)}
            labels={{
              title: t('playerRecovery.title'),
              description: t('playerRecovery.description'),
              review: t('playerRecovery.review'),
              retry: t('playerRecovery.retry'),
              reset: t('playerRecovery.reset'),
              resetConfirm: t('playerRecovery.resetConfirm'),
              confirm: t('playerRecovery.reset'),
              cancel: t('playerRecovery.cancel'),
              online: t('playerRecovery.online'),
              offline: t('playerRecovery.offline'),
              localActive: t('playerRecovery.localActive'),
              localEmpty: t('playerRecovery.localEmpty'),
              reviewFailed: t('playerRecovery.reviewFailed'),
              resetFailed: t('playerRecovery.resetFailed'),
              platformNotice: t('playerRecovery.platformNotice'),
              open: t('episodeSource.openOn', {
                platform: active.embedPlatform || 'YouTube',
              }),
            }}
          />
        </div>
      )}

      {!ageGated &&
        (series.alternatives.length > 0 ||
          active.embedPlatform === 'Vimeo') && (
          <aside className="ver-serie__alternatives">
            {active.embedPlatform === 'Vimeo' && (
              <span>{t('playerRecovery.vimeoConnection')}</span>
            )}
            {series.alternatives.length > 0 && (
              <>
                <span>{t('playerRecovery.externalNotice')}</span>
                {series.alternatives.map((link) => (
                  <Button
                    key={link.id}
                    href={withOutboundUtm(link.url, true)}
                    target="_blank"
                    rel={outboundRel(true)}
                    onClick={() => recordWatchLinkClick(link.id, 'series')}
                  >
                    {t('episodeSource.openOn', { platform: link.platform })}
                  </Button>
                ))}
              </>
            )}
          </aside>
        )}

      {/* Lo que se hace al terminar un video, pegado al reproductor. */}
      <div className="ver-serie__nav">
        {!ageGated && (
          <Button
            icon={<PushpinOutlined />}
            aria-pressed={pinnedPlayer}
            onClick={() => savePlayerPin(!pinnedPlayer)}
          >
            {t(
              pinnedPlayer
                ? 'titleExperience.unpinPlayer'
                : 'titleExperience.pinPlayer'
            )}
          </Button>
        )}
        <Button
          className="ver-serie__nav-prev"
          icon={<ArrowLeftOutlined />}
          disabled={previousMainIndex === null}
          onClick={() =>
            previousMainIndex !== null && selectEpisode(previousMainIndex)
          }
        >
          {t('verSerie.previousButton')}
        </Button>
        <span className="ver-serie__current-label">
          <strong>
            {t('verSerie.seasonShort', { n: active.seasonNumber })} ·{' '}
            {badgeLabel(active.parsed.name, t)}
          </strong>
        </span>
        {activeChapter && (
          <Button
            type={activeChapterWatched ? 'default' : 'primary'}
            className={`ver-serie__watched-btn${
              activeChapterWatched ? ' ver-serie__watched-btn--done' : ''
            }`}
            icon={
              activeChapterWatched ? <CheckCircleFilled /> : <CheckOutlined />
            }
            aria-pressed={activeChapterWatched}
            title={
              activeChapterWatched
                ? t('verSerie.unmarkChapter', {
                    n: activeChapter.chapterNumber,
                  })
                : undefined
            }
            loading={pendingKey === 'player'}
            disabled={!ready}
            onClick={toggleChapterWatched}
          >
            {activeChapterWatched
              ? t('verSerie.chapterWatched')
              : t('verSerie.markChapter', { n: activeChapter.chapterNumber })}
          </Button>
        )}
        <Button
          type={nextIsNewChapter ? 'primary' : 'default'}
          className="ver-serie__nav-next"
          icon={<ArrowRightOutlined />}
          iconPlacement="end"
          disabled={nextMainIndex === null}
          onClick={() => nextMainIndex !== null && selectEpisode(nextMainIndex)}
        >
          {nextIsNewChapter
            ? t('verSerie.nextChapterButton')
            : t('verSerie.nextButton')}
        </Button>
      </div>

      {autoMarked && (
        <Alert
          type="success"
          showIcon
          className="ver-serie__auto-marked"
          title={t('verSerie.autoMarkedChapter', {
            n: autoMarked.chapterNumber,
          })}
          action={
            <Button
              size="small"
              onClick={() => {
                void setWatched('auto-undo', autoMarked.episodeIds, false);
                setAutoMarked(null);
              }}
            >
              {t('verSerie.undoAutoMark')}
            </Button>
          }
        />
      )}

      {/* Tracking: mismo mecanismo que la ficha del catalogo (ViewStatus),
       * para que mirar una serie desde /ver la sume a "Viendo ahora" y a
       * las estadisticas del usuario aunque sea WATCHABLE_ONLY. */}
      <div id="series-section-tracking" className="ver-serie__tracking">
        <TrackingPanel
          seriesId={series.id}
          seriesTitle={series.title}
          seasons={trackingSeasons}
          airing={series.airing}
        />
      </div>

      {/* Conversar sobre el capitulo queda junto al reproductor: al pie de
       *  la lista, en el celu, habia que pasar todas las partes para verlo. */}
      <div className="ver-serie__community-link">
        <CommunityWorkLink seriesId={series.id} episodeId={active?.id} />
        {activeChapterCode && (
          <Button
            size="small"
            type={showChapterComments ? 'primary' : 'default'}
            icon={<CommentOutlined />}
            aria-expanded={showChapterComments}
            onClick={() => setShowChapterComments((prev) => !prev)}
          >
            {t('postViewing.chapterCommentAction', {
              code: activeChapterCode,
            })}
          </Button>
        )}
        {isAuthed && activeChapterCode && (
          <Button
            size="small"
            icon={<FileTextOutlined />}
            onClick={() => setNoteModalOpen(true)}
          >
            {t('postViewing.chapterNoteAction', {
              code: activeChapterCode,
            })}
          </Button>
        )}
        <div className="ver-serie__section-jumps">
          <a href="#series-section-ratings" className="ver-serie__jump-pill">
            <StarOutlined aria-hidden /> {t('postViewing.jumpToRatings')}
          </a>
          <a href="#series-section-reviews" className="ver-serie__jump-pill">
            <EditOutlined aria-hidden /> {t('postViewing.jumpToReviews')}
          </a>
          <a href="#series-section-comments" className="ver-serie__jump-pill">
            <CommentOutlined aria-hidden /> {t('postViewing.jumpToComments')}
          </a>
        </div>
        <SeriesReactions seriesId={series.id} />
        <ActivityPulse seriesId={series.id} />
      </div>

      <SeriesFacts seriesId={series.id} />

      {activeChapter &&
        activeChapterCode &&
        (justMarkedChapter === activeChapter.chapterNumber ||
          autoMarked?.chapterNumber === activeChapter.chapterNumber) &&
        !showChapterComments && (
          <div className="ver-serie__post-chapter-bar">
            <span className="ver-serie__post-chapter-title">
              {t('postViewing.chapterPromptTitle', {
                code: activeChapterCode,
              })}
            </span>
            <div className="ver-serie__post-chapter-actions">
              <Button
                size="small"
                type="primary"
                icon={<CommentOutlined />}
                onClick={() => {
                  setShowChapterComments(true);
                  setJustMarkedChapter(null);
                }}
              >
                {t('postViewing.chapterCommentAction', {
                  code: activeChapterCode,
                })}
              </Button>
              {isAuthed && (
                <Button
                  size="small"
                  icon={<FileTextOutlined />}
                  onClick={() => {
                    setNoteModalOpen(true);
                    setJustMarkedChapter(null);
                  }}
                >
                  {t('postViewing.chapterNoteAction', {
                    code: activeChapterCode,
                  })}
                </Button>
              )}
              <Button
                size="small"
                type="text"
                onClick={() => setJustMarkedChapter(null)}
              >
                {t('postViewing.dismiss')}
              </Button>
            </div>
          </div>
        )}

      {showChapterComments && activeChapterFirstEpisodeId && (
        <div className="ver-serie__chapter-comments">
          <div className="ver-serie__chapter-comments-head">
            <h3>
              {t('postViewing.chapterCommentsTitle', {
                code: activeChapterCode ?? '',
              })}
            </h3>
            <Button
              size="small"
              type="text"
              onClick={() => setShowChapterComments(false)}
            >
              {t('postViewing.dismiss')}
            </Button>
          </div>
          <CommentsList
            key={`ep-comments-${activeChapterFirstEpisodeId}`}
            episodeId={activeChapterFirstEpisodeId}
            compact
            placeholder={t('episodesList.commentsPlaceholder')}
          />
        </div>
      )}

      <AiringAlertCta seriesId={series.id} airWeekdays={series.airWeekdays} />

      <DismissibleNotice
        id="ver-subtitles"
        icon={<span>💬</span>}
        title={t('verSerie.subtitlesTitle')}
        closeLabel={t('aboutContentNotice.close')}
      >
        {t('verSerie.subtitlesBody')}
      </DismissibleNotice>

      {/* Tip de bloqueo regional: solo cuando este video tiene un bloqueo
       *  (el aviso de arriba ya dice cual) o, sin saber el pais, cuando la
       *  serie esta bloqueada en todos los mercados principales. */}
      {showGeoTip && (
        <div className="ver-serie__geoblock-tip">
          <span className="ver-serie__geoblock-icon">🌍</span>
          <div className="ver-serie__geoblock-text">
            <strong>{t('verSerie.regionTitle')}</strong>{' '}
            {t('verSerie.regionBody')}{' '}
            <Link
              href={
                isUserEmbed
                  ? '/plataformas'
                  : getSeriesUrl(series.id, series.title)
              }
              prefetch={false}
              className="ver-serie__geoblock-link"
            >
              {t('verSerie.whereToWatchLink')}
            </Link>
            .
          </div>
        </div>
      )}

      {/* Atribución de origen */}
      <div className="ver-serie__attribution-row">
        <EmbedAttribution
          seriesId={series.id}
          channelActionLabel={
            active.embedChannelName
              ? active.embedPlatform === 'YouTube'
                ? t('embedAttribution.subscribeButton', {
                    channelName: active.embedChannelName,
                  })
                : ['Vimeo', 'Dailymotion'].includes(active.embedPlatform ?? '')
                  ? t('episodeSource.followOn', {
                      channelName: active.embedChannelName,
                      platform: active.embedPlatform!,
                    })
                  : undefined
              : undefined
          }
          platform={active.embedPlatform}
          channelName={active.embedChannelName}
          channelUrl={active.embedChannelUrl}
          originalUrl={ageGated && !isAuthed ? null : active.embedUrl}
        />
        <div className="ver-serie__legal-column">
          <DismissibleNotice
            id="ver-official"
            icon={<InfoCircleOutlined />}
            closeLabel={t('aboutContentNotice.close')}
            className="ver-serie__legal-note"
          >
            {t('verSerie.officialPlaybackNote')}
          </DismissibleNotice>
          <div className="ver-serie__legal-links">
            <Link href="/creditos">{t('verSerie.creditsLink')}</Link> ·{' '}
            <Link href="/legal">{t('verSerie.legalNoticeLink')}</Link>
          </div>
        </div>
      </div>

      {/* Sinopsis del episodio */}
      {active.synopsis && (
        <div className="ver-serie__episode-synopsis">
          <h3>{t('verSerie.episodeSynopsisTitle')}</h3>
          <p>{active.synopsis}</p>
        </div>
      )}

      {/* Sinopsis general & Reparto */}
      <div id="series-section-info" className="ver-serie__info-grid">
        {(series.synopsis ||
          series.genres.length > 0 ||
          series.tags.length > 0 ||
          series.directors.length > 0) && (
          <div className="ver-serie__series-synopsis">
            <h3>{t('verSerie.aboutTheSeriesTitle')}</h3>
            {series.synopsis && <p>{series.synopsis}</p>}
            {series.directors.length > 0 && (
              <p className="ver-serie__directors">
                <strong>{t('seriesHeader.directorPlural')}:</strong>{' '}
                {series.directors.join(' · ')}
              </p>
            )}
            {(series.genres.length > 0 || series.tags.length > 0) && (
              <div className="ver-serie__chips">
                {series.genres.map((g) => (
                  <Tag key={`g-${g}`} color="blue">
                    {g}
                  </Tag>
                ))}
                {series.tags.map((t) => (
                  <Tag key={`t-${t}`}>{t}</Tag>
                ))}
              </div>
            )}
          </div>
        )}

        {series.actors && series.actors.length > 0 && (
          <div className="ver-serie__cast-card">
            <h3>{t('seriesHeader.cast')}</h3>
            <div className="ver-serie__cast-list">
              {series.actors.map((a) => (
                <Link
                  key={a.id}
                  href={`/actores/${a.id}`}
                  className="ver-serie__cast-item"
                >
                  <Avatar
                    src={a.imageUrl || undefined}
                    icon={<UserOutlined />}
                    size={36}
                  />
                  <div className="ver-serie__cast-info">
                    <span className="ver-serie__cast-name">{a.name}</span>
                    {a.stageName && (
                      <span className="ver-serie__cast-stage">
                        {a.stageName}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lista de episodios enriquecida con Miniaturas y Capítulos */}
      <div id="series-section-episodes" className="ver-serie__episodes">
        <div className="ver-serie__episodes-header">
          <h2>
            {t('verSerie.episodesTitle')} ({mainEpisodesCount})
          </h2>
          {extrasCount > 0 && (
            <Segmented
              value={filterMode}
              onChange={(val) =>
                setFilterMode(val as 'all' | 'episodes' | 'extras')
              }
              options={[
                { label: t('verSerie.filterAll'), value: 'all' },
                {
                  label: t('verSerie.filterChapters', {
                    n: mainEpisodesCount,
                  }),
                  value: 'episodes',
                },
                {
                  label: t('verSerie.filterExtras', { n: extrasCount }),
                  value: 'extras',
                },
              ]}
            />
          )}
        </div>

        {/* 1. Capítulos principales con preview visual */}
        {filterMode !== 'extras' && (
          <div className="ver-serie__chapters-container">
            {chapterGroups.map((group) => {
              const { seasonNumber, chapterNumber, thumbnail, items } = group;
              const isChapterActive = items.some(
                (it) => it.flatIndex === activeIdx
              );
              const isMultiPart = items.length > 1;
              const firstEpisode = items[0]?.episode;
              const Thumbnail = isMultiPart ? 'div' : 'button';
              const isChapterWatched = items.every((item) =>
                isWatched(item.episode.id)
              );

              return (
                <div
                  key={`chap-${seasonNumber}-${chapterNumber}`}
                  className={`ver-serie__chapter-card${
                    isChapterActive ? ' ver-serie__chapter-card--active' : ''
                  }`}
                >
                  {/* Preview de miniatura */}
                  {thumbnail && (
                    <Thumbnail
                      className="ver-serie__chapter-thumb-wrap"
                      type={isMultiPart ? undefined : 'button'}
                      aria-label={
                        isMultiPart
                          ? undefined
                          : `${t('verSerie.play')} · ${t('verSerie.chapterTitle', { n: chapterNumber })}`
                      }
                      onClick={
                        isMultiPart
                          ? undefined
                          : () => selectEpisode(items[0].flatIndex)
                      }
                    >
                      {/* thumbnail = thumb de YouTube (whitelisteado) o fallback
                       * a series.imageUrl, que puede ser una URL externa
                       * arbitraria no whitelisteada en remotePatterns. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumbnail}
                        alt={t('verSerie.chapterTitle', { n: chapterNumber })}
                        className="ver-serie__chapter-thumb"
                        loading="lazy"
                      />
                      <div className="ver-serie__chapter-thumb-overlay">
                        {isMultiPart ? (
                          <span className="ver-serie__part-count-badge">
                            {t('episodesList.parts', { n: items.length })}
                          </span>
                        ) : (
                          <PlayCircleOutlined className="ver-serie__play-icon-overlay" />
                        )}
                        {firstEpisode?.duration && (
                          <span className="ver-serie__duration-badge">
                            <ClockCircleOutlined /> {firstEpisode.duration} min
                          </span>
                        )}
                      </div>
                    </Thumbnail>
                  )}

                  <div className="ver-serie__chapter-body">
                    <div className="ver-serie__chapter-head">
                      <span className="ver-serie__chapter-title">
                        <PlayCircleOutlined />{' '}
                        {t('verSerie.chapterTitle', { n: chapterNumber })}
                      </span>
                      {/* Un toque, sin reproducir: para lo que se vio en
                       *  otro lado. Mismo estado que el boton del reproductor. */}
                      <WatchedToggle
                        label={
                          isChapterWatched
                            ? t('verSerie.chapterWatched')
                            : t('tracking.markChapterShort')
                        }
                        ariaLabel={t('verSerie.markChapter', {
                          n: chapterNumber,
                        })}
                        hint={
                          isChapterWatched
                            ? t('verSerie.unmarkChapter', { n: chapterNumber })
                            : t('verSerie.markChapter', { n: chapterNumber })
                        }
                        watched={isChapterWatched}
                        loading={
                          pendingKey === `card-${seasonNumber}-${chapterNumber}`
                        }
                        disabled={!ready}
                        onToggle={() =>
                          void setWatched(
                            `card-${seasonNumber}-${chapterNumber}`,
                            items.map((item) => item.episode.id),
                            !isChapterWatched
                          )
                        }
                      />
                      {isMultiPart && (
                        <span className="ver-serie__chapter-parts-hint">
                          {t('verSerie.splitInParts', { n: items.length })}
                        </span>
                      )}
                    </div>

                    {/* Selector de partes o botón directo */}
                    <div className="ver-serie__parts-row">
                      {items.map(({ flatIndex, episode }, partIndex) => {
                        const isActive = flatIndex === activeIdx;
                        const partWatched = isWatched(episode.id);
                        const partAvailability = availability(episode);
                        // Sin pais conocido no se marca nada: seria ruido.
                        const partBlocked =
                          partAvailability !== 'ok' &&
                          partAvailability !== 'blocked_somewhere';
                        const partLabel = isMultiPart
                          ? episode.parsed.partNumber
                            ? t('verSerie.partLabel', {
                                n: episode.parsed.partNumber,
                                total: episode.parsed.partTotal || 4,
                              })
                            : t('verSerie.partNumber', { n: partIndex + 1 })
                          : t('verSerie.play');

                        return (
                          <button
                            key={episode.id}
                            type="button"
                            className={`ver-serie__part-btn${
                              isActive ? ' ver-serie__part-btn--active' : ''
                            }${partWatched ? ' ver-serie__part-btn--watched' : ''}${
                              partBlocked ? ' ver-serie__part-btn--blocked' : ''
                            }`}
                            title={
                              partBlocked
                                ? t(AVAILABILITY_KEY[partAvailability], {
                                    platform:
                                      episode.embedPlatform || 'YouTube',
                                  })
                                : undefined
                            }
                            aria-current={isActive ? 'true' : undefined}
                            onClick={() => selectEpisode(flatIndex)}
                          >
                            {partWatched ? (
                              <CheckCircleFilled
                                aria-label={t('verSerie.chapterWatched')}
                              />
                            ) : (
                              isActive && <PlayCircleFilled />
                            )}
                            {partLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. Extras y Tráilers con miniatura */}
        {filterMode !== 'episodes' && extraEpisodes.length > 0 && (
          <div className="ver-serie__extras-section">
            <h3 className="ver-serie__section-subtitle">
              <VideoCameraOutlined /> {t('verSerie.extrasTitle')}
            </h3>
            <div className="ver-serie__extras-grid">
              {extraEpisodes.map(({ flatIndex, episode }) => {
                const isActive = flatIndex === activeIdx;
                const badge = episode.parsed;
                const thumb =
                  episode.embedPlatform === 'YouTube'
                    ? getYouTubeThumbnail(episode.embedVideoId)
                    : null;

                return (
                  <button
                    key={episode.id}
                    type="button"
                    className={`ver-serie__extra-card${
                      isActive ? ' ver-serie__extra-card--active' : ''
                    }`}
                    onClick={() => selectEpisode(flatIndex)}
                  >
                    {thumb && (
                      <div className="ver-serie__extra-thumb-wrap">
                        {/* thumb siempre viene de getYouTubeThumbnail(), dominio
                         * ya whitelisteado en next.config.ts remotePatterns. */}
                        <Image
                          src={thumb}
                          alt={badgeLabel(badge.name, t)}
                          fill
                          sizes="80px"
                          className="ver-serie__extra-thumb"
                        />
                        <PlayCircleOutlined className="ver-serie__play-icon-overlay" />
                      </div>
                    )}
                    <div className="ver-serie__extra-info">
                      <span className="ver-serie__extra-name">
                        {badgeLabel(badge.name, t)}
                      </span>
                      {badge.tag && (
                        <Tag
                          color={badge.tagColor}
                          className="ver-serie__extra-tag"
                        >
                          {t(BADGE_TAG_KEY[badge.tag])}
                        </Tag>
                      )}
                    </div>
                    {isActive && (
                      <PlayCircleFilled className="ver-serie__episode-active-icon" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Videos Privados no disponibles */}
        {privateEpisodes.length > 0 && filterMode === 'all' && (
          <div className="ver-serie__private-notice">
            <Tag color="default">
              <LockOutlined />{' '}
              {t('verSerie.privateVideos', { n: privateEpisodes.length })}
            </Tag>
          </div>
        )}
      </div>

      {/* Valoraciones, reseñas y comentarios de la serie para TODAS las obras en /ver */}
      <div className="ver-serie__ratings-reviews">
        <h2 className="ver-serie__community-heading">
          {t('postViewing.communitySectionTitle')}
        </h2>
        <div id="series-section-ratings">
          <RatingSection
            seriesId={series.id}
            existingRatings={series.ratings ?? []}
          />
        </div>
        <div id="series-section-reviews">
          <ReviewsSection seriesId={series.id} />
        </div>
        <div id="series-section-comments">
          <CommentsSection seriesId={series.id} />
        </div>
      </div>

      {isAuthed && (
        <EpisodeNoteModal
          episodeId={noteModalOpen ? activeChapterFirstEpisodeId : null}
          episodeLabel={activeChapterCode ?? undefined}
          open={noteModalOpen}
          onClose={() => setNoteModalOpen(false)}
        />
      )}
    </div>
  );
}
