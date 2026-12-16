'use client';

import { useHistoryScroll } from '@/hooks/useHistoryScroll';
import { updateNavigationUrl } from '@/lib/navigation-history';

import {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useDeferredValue,
  useRef,
  type ComponentType,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Row,
  Col,
  Tag,
  Input,
  Select,
  Button,
  Pagination,
  Tooltip,
  Drawer,
  Segmented,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  PlusOutlined,
  StarOutlined,
  StarFilled,
  DownOutlined,
  UpOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  SortAscendingOutlined,
  GlobalOutlined,
  RightOutlined,
  FireOutlined,
  ClockCircleOutlined,
  ThunderboltOutlined,
  CrownOutlined,
  PlayCircleOutlined,
  InboxOutlined,
  BarsOutlined,
  SettingOutlined,
  DashboardOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import Image from 'next/image';
import Link from 'next/link';
import { useMessage } from '@/hooks/useMessage';
import {
  QuickStatusButton,
  type QuickStatusAction,
} from '@/components/series/QuickStatusButton/QuickStatusButton';
import {
  listLocalProgress,
  localSeriesStatus,
  subscribeToLocalProgress,
} from '@/lib/local-progress';
import { saveSeriesStatus } from '@/lib/series-status-client';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { interpolateMessage } from '@/lib/i18n-format';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import { AboutContentNotice } from '@/components/common/AboutContentNotice/AboutContentNotice';
import {
  buildCatalogQuery,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  parseCatalogUrl,
  readCatalogPrefs,
  writeCatalogPrefs,
  type QuickFilterValue,
  type SortKey,
  type ViewMode,
} from './catalogUrl';
import {
  EmptyState,
  MediaCard,
  PanelCard,
  SectionHeader,
  useQuickPreviewController,
} from '@/components/design-system';
import type {
  QuickPreviewChip,
  QuickPreviewData,
} from '@/components/design-system';
import { isDirectServedImageUrl, cardImageUrl } from '@/lib/image-helpers';
import { canEditCatalog } from '@/lib/auth-client';
import { withViewTransition } from '@/lib/view-transitions';
import { getSeriesUrl, getVerUrl } from '@/lib/slug';
import type { SerieData, UniverseGroup, CatalogItem } from './catalogTypes';
import type { TranslationKey } from '@/i18n/messages';
import { groupIntoCatalogItems } from './catalogGrouping';
import { CatalogCarouselView } from './carousel/CatalogCarouselView/CatalogCarouselView';
import { ReorderConfigDrawer } from '@/components/carousel/ReorderConfigDrawer/ReorderConfigDrawer';
import { useReorderablePrefs } from '@/components/carousel/useReorderablePrefs';
import { CATALOG_CAROUSEL_CATEGORIES } from './carousel/catalogCarouselCategories';

import { unpackCatalog, type CatalogPayload } from './catalogTransport';
import { CatalogSynopsis } from '@/components/series/CatalogSynopsis/CatalogSynopsis';

interface CatalogoClientProps {
  payload: CatalogPayload;
}

const ALPHABET = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const QUICK_FILTER_CHIPS: {
  value: Exclude<QuickFilterValue, null>;
  icon: ComponentType;
  labelKey: TranslationKey;
}[] = [
  {
    value: 'watchable',
    icon: PlayCircleOutlined,
    labelKey: 'catalogo.quickFilterWatchable',
  },
  {
    value: 'popular',
    icon: FireOutlined,
    labelKey: 'catalogo.quickFilterPopular',
  },
  {
    value: 'recent',
    icon: ClockCircleOutlined,
    labelKey: 'catalogo.quickFilterRecent',
  },
  {
    value: 'trend',
    icon: ThunderboltOutlined,
    labelKey: 'catalogo.quickFilterTrend',
  },
  {
    value: 'featured',
    icon: CrownOutlined,
    labelKey: 'catalogo.quickFilterFeatured',
  },
];
const CATALOG_CAROUSEL_CATEGORY_IDS = CATALOG_CAROUSEL_CATEGORIES.map(
  (c) => c.id
);

const getColorByType = (tipo: string) => {
  const colorMap: Record<string, string> = {
    serie: 'purple',
    pelicula: 'magenta',
    corto: 'orange',
    especial: 'gold',
    anime: 'pink',
    reality: 'gold',
  };
  return colorMap[tipo] || 'default';
};

export function CatalogoClient({ payload }: CatalogoClientProps) {
  const router = useRouter();
  const message = useMessage();
  const { t } = useLocale();
  // Rol y viewStatus via useSession()/fetch client-side, no como prop del
  // servidor: la pagina ya no llama `await auth()` (mataba el revalidate,
  // ver page.tsx), asi que todo lo que dependia de la sesion se resuelve aca.
  const { data: session } = useSession();
  const userRole = session?.user?.role ?? null;
  // Nota: la comparacion original decia `=== 'EDITOR'`, un rol que no existe
  // en el enum `Role` (ADMIN/MODERATOR/COLLABORATOR/VISITOR) — quedaba muerta
  // en runtime y solo paso desapercibida porque `userRole` era `string | null`
  // (prop del servidor). Al pasar a useSession() (tipado) TS lo marco como
  // comparacion imposible. Unificado con el criterio real de canEditCatalog.
  const canEdit = canEditCatalog(userRole);

  const series = useMemo(() => unpackCatalog(payload), [payload]);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [watchStatuses, setWatchStatuses] = useState<Record<string, string>>(
    {}
  );
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!userRole) {
      // Sin cuenta, el estado vive en este navegador (local-progress.ts).
      setFavoriteIds(new Set());
      const loadLocal = () => {
        const statuses = Object.fromEntries(
          listLocalProgress().map(({ seriesId, progress }) => [
            String(seriesId),
            localSeriesStatus(progress),
          ])
        );
        setWatchStatuses(statuses);
        setViewedIds(
          new Set(
            Object.keys(statuses).filter((id) => statuses[id] === 'VISTA')
          )
        );
      };
      loadLocal();
      return subscribeToLocalProgress(loadLocal);
    }

    const controller = new AbortController();

    fetch('/api/favorites', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((ids: number[]) => setFavoriteIds(new Set(ids.map(String))))
      .catch(() => {});

    fetch('/api/view-status?all=true', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: Array<{ seriesId: number; status: string }>) => {
        setViewedIds(
          new Set(
            rows
              .filter((row) => row.status === 'VISTA')
              .map((row) => String(row.seriesId))
          )
        );
        setWatchStatuses(
          Object.fromEntries(
            rows.map((row) => [String(row.seriesId), row.status])
          )
        );
      })
      .catch(() => {});

    return () => controller.abort();
  }, [userRole, session?.user?.id]);

  const isFavorite = useCallback(
    (serieId: string) => favoriteIds.has(serieId),
    [favoriteIds]
  );

  // Filtros. Todo arranca en su valor por defecto y la URL (y las
  // preferencias de localStorage) se leen recien despues de montar: leerlas
  // al renderizar (useSearchParams) mandaba el catalogo entero a renderizarse
  // en el cliente y el HTML llegaba vacio a Google.
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const [selectedCountry, setSelectedCountry] = useState<string>();
  const [selectedType, setSelectedType] = useState<string>();
  const [selectedFormat, setSelectedFormat] = useState<string>();
  const [selectedGenre, setSelectedGenre] = useState<string>();
  const [selectedLanguage, setSelectedLanguage] = useState<string>();
  const [selectedProductionCompany, setSelectedProductionCompany] =
    useState<string>();
  const [selectedDirector, setSelectedDirector] = useState<string>();
  const [selectedActor, setSelectedActor] = useState<string>();
  const [selectedPlatform, setSelectedPlatform] = useState<string>();
  const [selectedViewed, setSelectedViewed] = useState<string>();
  const [selectedFavorite, setSelectedFavorite] = useState<string>();
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [yearFrom, setYearFrom] = useState<number>();
  const [yearTo, setYearTo] = useState<number>();
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedQuickFilter, setSelectedQuickFilter] =
    useState<QuickFilterValue>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [carouselConfigOpen, setCarouselConfigOpen] = useState(false);
  const carouselPrefs = useReorderablePrefs(
    'catalog-carousel-prefs',
    CATALOG_CAROUSEL_CATEGORY_IDS
  );
  const [sortBy, setSortBy] = useState<SortKey>('az');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prefs = readCatalogPrefs();
    setPageSize(prefs.pageSize);
    setViewMode(prefs.viewMode);
    setSortBy(prefs.sortBy);

    // Tambien en "atras" / "adelante": la URL manda.
    const applyUrl = () => {
      const filters = parseCatalogUrl(window.location.search);
      setSearchTerm(filters.q);
      setSelectedCountry(filters.country);
      setSelectedType(filters.type);
      setSelectedFormat(filters.format);
      setSelectedGenre(filters.genre);
      setSelectedLanguage(filters.language);
      setSelectedProductionCompany(filters.productionCompany);
      setSelectedDirector(filters.director);
      setSelectedActor(filters.actor);
      setSelectedPlatform(filters.platform);
      setSelectedViewed(filters.status);
      setSelectedFavorite(filters.fav);
      setSelectedTags(filters.tags);
      setMinRating(filters.rating);
      setYearFrom(filters.from);
      setYearTo(filters.to);
      setSelectedLetter(filters.letter);
      setSelectedQuickFilter(filters.quick);
      setCurrentPage(filters.page);
    };
    applyUrl();
    setHydrated(true);
    window.addEventListener('popstate', applyUrl);
    return () => window.removeEventListener('popstate', applyUrl);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeCatalogPrefs({ pageSize, viewMode, sortBy });
  }, [hydrated, pageSize, viewMode, sortBy]);

  const urlQuery = useMemo(
    () =>
      buildCatalogQuery({
        q: searchTerm,
        country: selectedCountry,
        type: selectedType,
        format: selectedFormat,
        genre: selectedGenre,
        language: selectedLanguage,
        productionCompany: selectedProductionCompany,
        director: selectedDirector,
        actor: selectedActor,
        platform: selectedPlatform,
        status: selectedViewed,
        fav: selectedFavorite,
        tags: selectedTags,
        rating: minRating,
        from: yearFrom,
        to: yearTo,
        letter: selectedLetter,
        quick: selectedQuickFilter,
        page: currentPage,
      }),
    [
      searchTerm,
      selectedCountry,
      selectedType,
      selectedFormat,
      selectedGenre,
      selectedLanguage,
      selectedProductionCompany,
      selectedDirector,
      selectedActor,
      selectedPlatform,
      selectedViewed,
      selectedFavorite,
      selectedTags,
      minRating,
      yearFrom,
      yearTo,
      selectedLetter,
      selectedQuickFilter,
      currentPage,
    ]
  );

  // Filtros y busqueda van a la URL con replace (no llenan el historial por
  // tecla); la paginacion hace push en syncPageInUrl.
  useEffect(() => {
    if (!hydrated || window.location.pathname !== '/catalogo') return;
    const next = urlQuery ? `/catalogo?${urlQuery}` : '/catalogo';
    if (next !== window.location.pathname + window.location.search) {
      updateNavigationUrl(next);
    }
  }, [hydrated, urlQuery]);
  useHistoryScroll(hydrated, urlQuery);
  const [showAlphaIndex, setShowAlphaIndex] = useState(false);
  // sessionStorage: persiste mientras la pestaña este abierta. Sobrevive
  // F5, paginacion, filtros, navegacion a /series/X y vuelta. Se resetea
  // Solo una card expandida a la vez (single +info o universo "Ver series").
  // Sin storage: si volves desde /series/X, F5, o cerras pestaña, todo cerrado.
  // Comportamiento consistente con expectativa natural — abrir info en otra
  // card cierra la previa, como ya hacian los single cards entre si.
  // Key format: 'serie-${id}' para +info de single, 'universe-${id}' para
  // expansion de universo.
  const [expandedItemKey, setExpandedItemKey] = useState<string | null>(null);

  const isMobile = useMediaQuery('(max-width: 768px)');

  const countries = useMemo(() => {
    const uniqueCountries = Array.from(
      new Set(series.map((s) => s.pais).filter(Boolean))
    );
    return uniqueCountries.sort();
  }, [series]);

  const availablePlatforms = useMemo(() => {
    const platforms = new Set<string>();
    series.forEach((s) => s.platforms?.forEach((p) => platforms.add(p)));
    return Array.from(platforms).sort();
  }, [series]);

  const availableTags = useMemo(() => {
    const tagMap = new Map<number, string>();
    series.forEach((s) => {
      s.tags?.forEach((t) => tagMap.set(t.id, t.name));
    });
    return Array.from(tagMap.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [series]);

  const detailFilterOptions = useMemo(() => {
    const unique = (values: Array<string | null | undefined>) =>
      Array.from(
        new Set(values.filter((value): value is string => Boolean(value)))
      )
        .sort((a, b) => a.localeCompare(b))
        .map((value) => ({ value, label: value }));
    return {
      formats: unique(series.map((item) => item.formato)),
      genres: unique(series.flatMap((item) => item.genres ?? [])),
      languages: unique(series.map((item) => item.originalLanguage)),
      companies: unique(series.map((item) => item.productionCompany)),
      directors: unique(series.flatMap((item) => item.directors ?? [])),
      actors: unique(series.flatMap((item) => item.actors ?? [])),
    };
  }, [series]);

  const yearBounds = useMemo(() => {
    const years = series.map((s) => s.anio).filter((y) => y > 0);
    return {
      min: Math.min(...years, 1990),
      max: Math.max(...years, 2026),
    };
  }, [series]);

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    series.forEach((s) => {
      const first = s.titulo.charAt(0).toUpperCase();
      if (/[A-Z]/.test(first)) {
        letters.add(first);
      } else {
        letters.add('#');
      }
    });
    return letters;
  }, [series]);

  const hasActiveFilters = !!(
    searchTerm ||
    selectedCountry ||
    selectedType ||
    selectedFormat ||
    selectedGenre ||
    selectedLanguage ||
    selectedProductionCompany ||
    selectedDirector ||
    selectedActor ||
    selectedPlatform ||
    selectedViewed ||
    selectedFavorite ||
    selectedQuickFilter ||
    selectedTags.length > 0 ||
    selectedLetter ||
    minRating > 0 ||
    yearFrom ||
    yearTo
  );

  // Filter series first, then group by universe
  const filteredSeries = useMemo(() => {
    let filtered = [...series];

    if (deferredSearchTerm) {
      const term = deferredSearchTerm.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.titulo.toLowerCase().includes(term) ||
          s.pais.toLowerCase().includes(term) ||
          s.tipo.toLowerCase().includes(term) ||
          s.universoNombre?.toLowerCase().includes(term)
      );
    }

    if (selectedCountry) {
      filtered = filtered.filter((s) => s.pais === selectedCountry);
    }

    if (selectedType) {
      filtered = filtered.filter((s) => s.tipo === selectedType);
    }

    if (selectedFormat) {
      filtered = filtered.filter((s) => s.formato === selectedFormat);
    }

    if (selectedGenre) {
      const term = selectedGenre.toLowerCase();
      filtered = filtered.filter((s) =>
        s.genres?.some((name) => name.toLowerCase() === term)
      );
    }

    if (selectedLanguage) {
      const term = selectedLanguage.toLowerCase();
      filtered = filtered.filter(
        (s) => s.originalLanguage?.toLowerCase() === term
      );
    }

    if (selectedProductionCompany) {
      const term = selectedProductionCompany.toLowerCase();
      filtered = filtered.filter(
        (s) => s.productionCompany?.toLowerCase() === term
      );
    }

    if (selectedDirector) {
      const term = selectedDirector.toLowerCase();
      filtered = filtered.filter((s) =>
        s.directors?.some((name) => name.toLowerCase() === term)
      );
    }

    if (selectedActor) {
      const term = selectedActor.toLowerCase();
      filtered = filtered.filter((s) =>
        s.actors?.some((name) => name.toLowerCase() === term)
      );
    }

    if (selectedPlatform) {
      filtered = filtered.filter((s) =>
        s.platforms?.includes(selectedPlatform)
      );
    }

    if (selectedViewed === 'watched') {
      filtered = filtered.filter((s) => viewedIds.has(s.id));
    } else if (selectedViewed === 'unwatched') {
      filtered = filtered.filter((s) => !viewedIds.has(s.id));
    }

    if (
      selectedViewed === 'VIENDO' ||
      selectedViewed === 'RETOMAR' ||
      selectedViewed === 'ABANDONADA' ||
      selectedViewed === 'CANCELADA' ||
      selectedViewed === 'QUIERO_VER'
    ) {
      filtered = filtered.filter((s) => watchStatuses[s.id] === selectedViewed);
    }

    if (selectedFavorite === 'favorites') {
      filtered = filtered.filter((s) => favoriteIds.has(s.id));
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter((s) => {
        const ids = new Set(s.tags?.map((t) => t.id) ?? []);
        return selectedTags.every((tagId) => ids.has(tagId));
      });
    }

    if (minRating > 0) {
      filtered = filtered.filter((s) => (s.rating ?? 0) >= minRating);
    }

    if (yearFrom) {
      filtered = filtered.filter((s) => (s.anio ?? 0) >= yearFrom);
    }

    if (yearTo) {
      filtered = filtered.filter((s) => (s.anio ?? 0) <= yearTo);
    }

    if (selectedLetter) {
      filtered = filtered.filter((s) => {
        const first = s.titulo.charAt(0).toUpperCase();
        if (selectedLetter === '#') {
          return !/[A-Z]/.test(first);
        }
        return first === selectedLetter;
      });
    }

    if (selectedQuickFilter === 'watchable') {
      filtered = filtered.filter((s) => s.watchableHere);
    }

    if (selectedQuickFilter === 'popular') {
      filtered = filtered.filter((s) => (s.rating ?? 0) >= 8);
    }

    if (selectedQuickFilter === 'recent') {
      const currentYear = new Date().getFullYear();
      filtered = filtered.filter((s) => (s.anio ?? 0) >= currentYear - 1);
    }

    if (selectedQuickFilter === 'trend') {
      const currentYear = new Date().getFullYear();
      filtered = filtered.filter(
        (s) => (s.rating ?? 0) >= 7 && (s.anio ?? 0) >= currentYear - 3
      );
    }

    if (selectedQuickFilter === 'featured') {
      // Curadas por Flor/admin (item destacar-en-catalogo). Se ordenan por
      // featuredOrder manual (menor = primero); empatadas en el default (0)
      // caen a orden alfabetico, que ya trae `series` desde el server.
      filtered = filtered
        .filter((s) => s.featured)
        .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
    }

    return filtered;
  }, [
    series,
    deferredSearchTerm,
    selectedCountry,
    selectedType,
    selectedFormat,
    selectedGenre,
    selectedLanguage,
    selectedProductionCompany,
    selectedDirector,
    selectedActor,
    selectedPlatform,
    selectedViewed,
    viewedIds,
    watchStatuses,
    selectedFavorite,
    favoriteIds,
    selectedTags,
    selectedLetter,
    selectedQuickFilter,
    minRating,
    yearFrom,
    yearTo,
  ]);

  // Group filtered series into CatalogItems (universe groups + singles) —
  // la agrupacion en si vive en catalogGrouping.ts (compartida con la
  // categoria "Sagas y universos" del modo carrusel), el orden de
  // presentacion queda aca porque es especifico de la grilla/lista.
  const catalogItems = useMemo((): CatalogItem[] => {
    const items = groupIntoCatalogItems(filteredSeries);

    // Sort items according to user preference
    items.sort((a, b) => {
      const nameA = a.type === 'universe' ? a.universoNombre : a.serie.titulo;
      const nameB = b.type === 'universe' ? b.universoNombre : b.serie.titulo;
      const yearA =
        a.type === 'universe' ? (a.series[0]?.anio ?? 0) : (a.serie.anio ?? 0);
      const yearB =
        b.type === 'universe' ? (b.series[0]?.anio ?? 0) : (b.serie.anio ?? 0);
      const ratingA =
        a.type === 'universe'
          ? (a.series[0]?.rating ?? 0)
          : (a.serie.rating ?? 0);
      const ratingB =
        b.type === 'universe'
          ? (b.series[0]?.rating ?? 0)
          : (b.serie.rating ?? 0);

      switch (sortBy) {
        case 'za':
          return nameB.localeCompare(nameA);
        case 'year-desc':
          return yearB - yearA || nameA.localeCompare(nameB);
        case 'year-asc':
          return yearA - yearB || nameA.localeCompare(nameB);
        case 'rating-desc':
          return ratingB - ratingA || nameA.localeCompare(nameB);
        default: // 'az'
          return nameA.localeCompare(nameB);
      }
    });

    return items;
  }, [filteredSeries, sortBy]);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return catalogItems.slice(startIndex, startIndex + pageSize);
  }, [catalogItems, currentPage, pageSize]);

  // Sincroniza currentPage con ?page=N en URL.
  // - `mode: 'push'`: navegacion intencional (click en Pagination). Cada cambio
  //   genera una back entry, asi `back` desde page 5 va a page 4 (o la pagina
  //   anterior si saltaron). Necesario para no perder pasos al navegar.
  // - `mode: 'replace'`: reset implicito (cambio de filtro, search keystroke,
  //   alphabet jump). NO genera back entry — sino cada tecla del search
  //   crearia una.
  // page=1 se omite del query string (URL limpia).
  // La paginacion agrega una entrada al historial ("atras" vuelve a la
  // pagina anterior). Los filtros van con replace, desde el efecto de arriba.
  const syncPageInUrl = (nextPage: number, mode: 'push' | 'replace') => {
    if (mode !== 'push') return;
    const params = new URLSearchParams(urlQuery);
    if (nextPage > 1) params.set('page', String(nextPage));
    else params.delete('page');
    const qs = params.toString();
    updateNavigationUrl(qs ? `/catalogo?${qs}` : '/catalogo', 'push');
  };

  const handleFilterChange = () => {
    // No colapsa los paneles expandidos: el usuario los quiere persistentes
    // durante la sesion (sessionStorage los mantiene).
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCountry(undefined);
    setSelectedType(undefined);
    setSelectedFormat(undefined);
    setSelectedGenre(undefined);
    setSelectedLanguage(undefined);
    setSelectedProductionCompany(undefined);
    setSelectedDirector(undefined);
    setSelectedActor(undefined);
    setSelectedPlatform(undefined);
    setSelectedViewed(undefined);
    setSelectedFavorite(undefined);
    setSelectedTags([]);
    setSelectedLetter(null);
    setSelectedQuickFilter(null);
    setMinRating(0);
    setYearFrom(undefined);
    setYearTo(undefined);
    setCurrentPage(1);
  };

  // `e` opcional: desde la card viene con evento (hay que frenar la
  // propagacion para no navegar al detalle), desde el quick preview no.
  const toggleFavorite = async (serieId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();

    const wasFavorite = favoriteIds.has(serieId);
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (wasFavorite) next.delete(serieId);
      else next.add(serieId);
      return next;
    });

    try {
      const response = await fetch(`/api/series/${serieId}/favorite`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Error al actualizar favorito');

      const data = await response.json();
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (data.isFavorite) next.add(serieId);
        else next.delete(serieId);
        return next;
      });
    } catch (error) {
      console.error('Error toggling favorite:', error);
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (wasFavorite) next.add(serieId);
        else next.delete(serieId);
        return next;
      });
      message.error(t('catalogo.favoriteError'));
    }
  };

  // Menu rapido de la tarjeta: con cuenta o en este navegador, igual.
  const handleQuickStatus = async (
    serie: SerieData,
    action: QuickStatusAction
  ) => {
    if (action === 'WATCHING') {
      handleCardClick(serie.id, serie.titulo);
      return;
    }
    const previous = watchStatuses[serie.id];
    const next = action === 'CLEAR' ? 'SIN_VER' : action;
    const applyLocally = (status: string | undefined) => {
      setWatchStatuses((prev) => {
        const copy = { ...prev };
        if (status === undefined || status === 'SIN_VER') delete copy[serie.id];
        else copy[serie.id] = status;
        return copy;
      });
      setViewedIds((prev) => {
        const copy = new Set(prev);
        if (status === 'VISTA') copy.add(serie.id);
        else copy.delete(serie.id);
        return copy;
      });
    };
    applyLocally(next);
    try {
      await saveSeriesStatus(
        Number(serie.id),
        next,
        userRole ? 'account' : 'local'
      );
      message.success(
        action === 'CLEAR'
          ? t('tracking.intentCleared')
          : t('tracking.quickSaved', {
              title: serie.titulo,
              label:
                action === 'VISTA'
                  ? t('viewStatusToggle.vista')
                  : t('viewStatusToggle.quieroVer'),
            })
      );
    } catch {
      applyLocally(previous);
      message.error(t('viewStatusToggle.errorUpdate'));
    }
  };

  const renderQuickStatus = (serie: SerieData, className: string) => (
    <QuickStatusButton
      status={watchStatuses[serie.id]}
      className={className}
      onAction={(action) => void handleQuickStatus(serie, action)}
      labels={{
        trigger: t('tracking.quickTrigger'),
        wantToWatch: t('tracking.wantToWatch'),
        watching: t('tracking.quickWatching'),
        watched: t('tracking.quickWatched'),
        clear: t('tracking.quickClear'),
      }}
    />
  );

  const handleCardClick = (id: string, title?: string) => {
    withViewTransition(() => router.push(getSeriesUrl(id, title)));
  };

  // ─── Vista rapida ──────────────────────────────────────────────────
  // Antes el boton del ojo hacia exactamente lo mismo que un click en la
  // card (router.push al detalle), asi que no habia forma de mirar la
  // sinopsis, el elenco o los generos sin cambiar de pagina. Ahora abre un
  // preview en el lugar, con chips que ademas aplican el filtro
  // correspondiente sobre el catalogo.
  const quickPreviewLabels = useMemo(
    () => ({
      close: t('quickPreview.close'),
      synopsis: t('quickPreview.synopsis'),
      noSynopsis: t('quickPreview.noSynopsis'),
      moreInfo: t('quickPreview.moreInfo'),
    }),
    [t]
  );

  const applyFilterFromPreview = (apply: () => void) => {
    apply();
    handleFilterChange();
  };

  const buildSeriePreview = (serie: SerieData): QuickPreviewData => {
    const fav = isFavorite(serie.id);
    const watched = viewedIds.has(serie.id);

    const chipsFrom = (
      prefix: string,
      values: string[] | undefined,
      apply: (value: string) => void
    ): QuickPreviewChip[] =>
      (values ?? []).map((value) => ({
        key: `${prefix}-${value}`,
        label: value,
        onSelect: () => applyFilterFromPreview(() => apply(value)),
      }));

    return {
      id: serie.id,
      title: serie.titulo,
      imageUrl: cardImageUrl(serie),
      imagePosition: serie.imagePosition,
      coverAspect: '16:9',
      badges: [
        {
          key: 'type',
          label: serie.tipo.toUpperCase(),
          color: getColorByType(serie.tipo),
        },
        ...(serie.rating != null && serie.rating > 0
          ? [{ key: 'rating', label: `\u2605 ${serie.rating}`, color: 'gold' }]
          : []),
        ...(watched
          ? [
              {
                key: 'watched',
                label: t('catalogo.watchedTag'),
                color: 'success',
              },
            ]
          : []),
      ],
      meta: (
        <>
          <span>
            <CountryFlag code={serie.paisCode} size="small" /> {serie.pais}
          </span>
          {serie.anio > 0 && <span>{serie.anio}</span>}
          {serie.universoNombre && (
            <span>
              {t('quickPreview.universe')}: {serie.universoNombre}
            </span>
          )}
        </>
      ),
      synopsisContent: (
        <CatalogSynopsis
          key={serie.id}
          seriesId={serie.id}
          labels={{
            empty: t('quickPreview.noSynopsis'),
            loading: t('bottomNav.loading'),
            error: t('quickPreview.loadError'),
            retry: t('trackingWorkspace.retry'),
          }}
        />
      ),
      facts: [
        ...(serie.temporadas > 0
          ? [
              {
                key: 'seasons',
                label: t('quickPreview.seasons'),
                value: serie.temporadas,
              },
            ]
          : []),
        ...(serie.episodios > 0
          ? [
              {
                key: 'episodes',
                label: t('quickPreview.episodes'),
                value: serie.episodios,
              },
            ]
          : []),
        ...((serie.runtimeHours ?? 0) > 0
          ? [
              {
                key: 'runtime',
                label: t('quickPreview.runtime'),
                value: `${serie.runtimeHours}h`,
              },
            ]
          : []),
        ...(serie.originalLanguage
          ? [
              {
                key: 'language',
                label: t('quickPreview.language'),
                value: serie.originalLanguage,
              },
            ]
          : []),
      ],
      chipGroups: [
        {
          key: 'genres',
          label: t('quickPreview.genres'),
          chips: chipsFrom('genre', serie.genres, setSelectedGenre),
        },
        {
          key: 'tags',
          label: t('quickPreview.tags'),
          chips: (serie.tags ?? []).map((tag) => ({
            key: `tag-${tag.id}`,
            label: tag.name,
            onSelect: () =>
              applyFilterFromPreview(() => setSelectedTags([tag.id])),
          })),
        },
        {
          key: 'cast',
          label: t('quickPreview.cast'),
          chips: chipsFrom('actor', serie.actors, setSelectedActor),
        },
        {
          key: 'directors',
          label: t('quickPreview.directors'),
          chips: chipsFrom('director', serie.directors, setSelectedDirector),
        },
        {
          key: 'platforms',
          label: t('quickPreview.platforms'),
          chips: chipsFrom('platform', serie.platforms, setSelectedPlatform),
        },
      ],
      actions: [
        // Si se ve aca, lo primero es poder mirarla; la ficha queda al lado.
        ...(serie.watchableHere
          ? [
              {
                key: 'watch',
                label: t('quickPreview.watchNow'),
                icon: <PlayCircleOutlined />,
                variant: 'primary' as const,
                href: getVerUrl(Number(serie.id), serie.titulo),
              },
            ]
          : []),
        {
          key: 'detail',
          label: t('quickPreview.fullDetail'),
          icon: <InfoCircleOutlined />,
          variant: serie.watchableHere
            ? ('default' as const)
            : ('primary' as const),
          href: getSeriesUrl(serie.id, serie.titulo),
        },
        {
          key: 'favorite',
          label: fav ? t('catalogo.removeFavorite') : t('catalogo.addFavorite'),
          icon: fav ? <StarFilled /> : <StarOutlined />,
          active: fav,
          iconOnlyOnHoverCard: true,
          onClick: () => {
            void toggleFavorite(serie.id);
          },
        },
      ],
    };
  };

  // El preview guardado invoca esta ref, no la closure del render en que
  // se abrio: sin esto, marcar favorito adentro del preview no daria vuelta
  // la estrella (la data quedaria congelada en el estado viejo).
  const buildSeriePreviewRef = useRef(buildSeriePreview);
  buildSeriePreviewRef.current = buildSeriePreview;

  const quickPreviewApi = useQuickPreviewController({
    labels: quickPreviewLabels,
    // Solo en carrusel: en grilla y lista el hover-preview tapa las cards
    // vecinas y se abre solo al pasar el mouse. Ahi se abre con "+ info".
    hoverEnabled: viewMode === 'carousel',
  });
  const { overlays: quickPreviewOverlays } = quickPreviewApi;

  // Toggle unico: cierra cualquier otra card expandida (single o universo)
  // y abre la nueva. Re-click sobre la misma cierra.
  const toggleExpandedItem = (key: string) => {
    setExpandedItemKey((prev) => (prev === key ? null : key));
  };

  const toggleUniverse = (universoId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleExpandedItem(`universe-${universoId}`);
  };

  const yearOptions = Array.from(
    { length: yearBounds.max - yearBounds.min + 1 },
    (_, i) => yearBounds.min + i
  );

  // --- Render helpers ---

  // Las primeras cards de la grilla son el LCP de /catalogo (la pagina de
  // mas trafico) — antes SIEMPRE se cargaban con fetchPriority="low", asi que
  // el elemento LCP se lazy-cargaba como cualquier otro. `priority` (que
  // ademas desactiva el lazy-load) solo va en las primeras ~4, para no
  // preload-ear de mas.
  // Link directo al reproductor. Frena el click para que la card no abra
  // la ficha por debajo.
  const renderWatchHere = (serie: SerieData) =>
    serie.watchableHere ? (
      <Link
        href={getVerUrl(Number(serie.id), serie.titulo)}
        className="catalogo-watch-here"
        onClick={(e) => e.stopPropagation()}
      >
        <PlayCircleOutlined aria-hidden="true" /> {t('catalogo.watchHere')}
      </Link>
    ) : null;

  // Misma card que el resto del sitio (MediaCard). Lo propio del catalogo
  // va en sus slots: favorito y estado rapido en `actions`, la meta en
  // `subtitle`/`description` y lo clickeable aparte (link al reproductor,
  // "+ info") en `footer`, fuera del boton de la card.
  const renderSingleCard = (serie: SerieData, index: number) => {
    const isInfoExpanded = expandedItemKey === `serie-${serie.id}`;
    const actorHighlights = (serie.actors ?? []).slice(0, 3);
    const hasSeasonInfo = serie.temporadas > 0;
    const hasEpisodeInfo = serie.episodios > 0;
    const hasRuntimeInfo = (serie.runtimeHours ?? 0) > 0;
    const hasActorInfo = actorHighlights.length > 0;
    const hasExpandableInfo =
      hasSeasonInfo || hasEpisodeInfo || hasRuntimeInfo || hasActorInfo;
    const imageUrl = cardImageUrl(serie);

    const favLabel = isFavorite(serie.id)
      ? t('catalogo.removeFavorite')
      : t('catalogo.addFavorite');
    return (
      <MediaCard
        className="catalogo-card"
        aspectRatio="16:9"
        imageUrl={imageUrl}
        imageAlt={serie.titulo}
        unoptimizedImage={isDirectServedImageUrl(imageUrl)}
        imagePriority={index < 4}
        imagePosition={serie.imagePosition}
        imageQuality={55}
        onClick={() => handleCardClick(serie.id, serie.titulo)}
        preview={{
          api: quickPreviewApi,
          getData: () => buildSeriePreviewRef.current(serie),
          openLabel: t('quickPreview.open'),
        }}
        actions={
          <>
            <Tooltip title={favLabel}>
              <button
                type="button"
                className={`catalogo-card-action${isFavorite(serie.id) ? ' catalogo-card-action--favorite' : ''}`}
                aria-label={favLabel}
                aria-pressed={isFavorite(serie.id)}
                onClick={(e) => toggleFavorite(serie.id, e)}
              >
                {isFavorite(serie.id) ? <StarFilled /> : <StarOutlined />}
              </button>
            </Tooltip>
            {renderQuickStatus(serie, 'catalogo-card-action')}
          </>
        }
        title={serie.titulo}
        subtitle={
          <span className="catalogo-card-meta">
            <span>
              <CountryFlag code={serie.paisCode} size="small" /> {serie.pais}
            </span>
            {serie.rating != null && serie.rating > 0 && (
              <Tag color="gold" className="catalogo-tag-flat">
                ★ {serie.rating}
              </Tag>
            )}
          </span>
        }
        description={
          <span className="catalogo-card-tags">
            <Tag
              color={getColorByType(serie.tipo)}
              className="catalogo-tag-flat"
            >
              {serie.tipo.toUpperCase()}
            </Tag>
            {serie.anio > 0 && <span>{serie.anio}</span>}
            {serie.temporadas > 0 && (
              <span>
                {serie.temporadas}T
                {serie.episodios > 0 && ` ${serie.episodios}E`}
              </span>
            )}
            {(serie.runtimeHours ?? 0) > 0 && (
              <span>{serie.runtimeHours}h</span>
            )}
            {serie.platforms && serie.platforms.length > 0 && (
              <Tag color="cyan" className="catalogo-tag-flat">
                {serie.platforms[0]}
              </Tag>
            )}
            {serie.genres && serie.genres.length > 0 && (
              <Tag color="default" className="catalogo-tag-flat">
                {serie.genres[0]}
              </Tag>
            )}
            {viewedIds.has(serie.id) ? (
              <Tag color="success">{t('catalogo.watchedTag')}</Tag>
            ) : watchStatuses[serie.id] === 'VIENDO' ? (
              <Tag color="processing">{t('viewStatusToggle.viendo')}</Tag>
            ) : watchStatuses[serie.id] === 'RETOMAR' ? (
              <Tag color="warning">{t('viewStatusToggle.retomar')}</Tag>
            ) : watchStatuses[serie.id] === 'QUIERO_VER' ? (
              <Tag color="purple">{t('viewStatusToggle.quieroVer')}</Tag>
            ) : null}
          </span>
        }
        footer={
          (serie.watchableHere || hasExpandableInfo) && (
            <div className="catalogo-card-footer">
              <div className="catalogo-card-footer-row">
                {hasExpandableInfo && (
                  <button
                    type="button"
                    className={`catalogo-card-more${isInfoExpanded ? ' catalogo-card-more--active' : ''}`}
                    aria-expanded={isInfoExpanded}
                    onClick={() => toggleExpandedItem(`serie-${serie.id}`)}
                  >
                    {isInfoExpanded
                      ? t('catalogo.hideInfo')
                      : t('catalogo.moreInfo')}
                  </button>
                )}
                {renderWatchHere(serie)}
              </div>
              {hasExpandableInfo && isInfoExpanded && (
                <div className="catalogo-card-info">
                  {hasSeasonInfo && (
                    <div className="catalogo-card-info-line">
                      <span>{t('catalogo.infoSeasons')}</span>
                      <strong>{serie.temporadas}</strong>
                    </div>
                  )}
                  {hasEpisodeInfo && (
                    <div className="catalogo-card-info-line">
                      <span>{t('catalogo.infoEpisodes')}</span>
                      <strong>{serie.episodios}</strong>
                    </div>
                  )}
                  {hasRuntimeInfo && (
                    <div className="catalogo-card-info-line">
                      <span>{t('catalogo.infoRuntime')}</span>
                      <strong>{serie.runtimeHours}h</strong>
                    </div>
                  )}
                  {hasActorInfo && (
                    <div className="catalogo-card-info-line catalogo-card-info-line--stacked">
                      <span>{t('catalogo.infoActors')}</span>
                      <strong>{actorHighlights.join(', ')}</strong>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        }
      />
    );
  };

  const renderUniverseCard = (group: UniverseGroup, index: number) => {
    const firstSerie = group.series[0];
    const isExpanded = expandedItemKey === `universe-${group.universoId}`;
    const imageUrl = cardImageUrl(firstSerie);
    return (
      <div className="universe-card-wrapper">
        <MediaCard
          className="catalogo-card"
          aspectRatio="16:9"
          imageUrl={imageUrl}
          imageAlt={group.universoNombre}
          unoptimizedImage={isDirectServedImageUrl(imageUrl)}
          imagePriority={index < 4}
          imagePosition={firstSerie.imagePosition}
          imageQuality={55}
          onClick={() => toggleExpandedItem(`universe-${group.universoId}`)}
          title={group.universoNombre}
          subtitle={
            <span className="catalogo-card-meta">
              {firstSerie.paisCode && (
                <CountryFlag code={firstSerie.paisCode} size="small" />
              )}
              <Tag color="purple" className="catalogo-tag-flat">
                <GlobalOutlined />{' '}
                {interpolateMessage(t('catalogo.universeTitles'), {
                  n: String(group.series.length),
                })}
              </Tag>
            </span>
          }
          description={
            <span className="catalogo-card-tags">
              {isExpanded ? <UpOutlined /> : <DownOutlined />}{' '}
              {t('catalogo.universeExpand')}
            </span>
          }
        />
        {isExpanded && (
          <div className="universe-expand-panel">
            {group.series.map((serie) => (
              <Link
                key={serie.id}
                className="universe-expand-entry"
                href={getSeriesUrl(serie.id, serie.titulo)}
                prefetch={false}
              >
                <span className="universe-expand-entry-title">
                  {serie.titulo}
                </span>
                <div className="universe-expand-entry-meta">
                  <Tag
                    color={getColorByType(serie.tipo)}
                    className="catalogo-tag-flat"
                  >
                    {serie.tipo.toUpperCase()}
                  </Tag>
                  {serie.anio > 0 && <span>{serie.anio}</span>}
                  {serie.rating != null && serie.rating > 0 && (
                    <Tag color="gold" className="catalogo-tag-flat">
                      {serie.rating}
                    </Tag>
                  )}
                </div>
                <RightOutlined />
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderSingleListItem = (serie: SerieData) => {
    const favLabel = isFavorite(serie.id)
      ? t('catalogo.removeFavorite')
      : t('catalogo.addFavorite');
    return (
      <div
        className={`serie-list-item serie-list-item--${serie.tipo}`}
        role="button"
        tabIndex={0}
        aria-label={serie.titulo}
        onClick={() => handleCardClick(serie.id, serie.titulo)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick(serie.id, serie.titulo);
          }
        }}
      >
        <div className="serie-list-item-cover">
          {cardImageUrl(serie) ? (
            <Image
              src={cardImageUrl(serie)!}
              alt=""
              fill
              sizes="48px"
              quality={50}
              fetchPriority="low"
              unoptimized={isDirectServedImageUrl(cardImageUrl(serie))}
              style={{
                objectFit: 'cover',
                objectPosition: serie.imagePosition || 'center',
              }}
            />
          ) : (
            <div className="catalogo-fallback-cover" />
          )}
        </div>
        <div className="serie-list-item-content">
          <span className="serie-list-item-title">{serie.titulo}</span>
          <div className="serie-list-item-meta">
            <Tag
              color={getColorByType(serie.tipo)}
              className="catalogo-tag-flat"
            >
              {serie.tipo.toUpperCase()}
            </Tag>
            <span>
              <CountryFlag code={serie.paisCode} size="small" /> {serie.pais}
            </span>
            {serie.anio > 0 && <span>{serie.anio}</span>}
            {serie.rating != null && serie.rating > 0 && (
              <Tag color="gold" className="catalogo-tag-flat">
                {serie.rating}
              </Tag>
            )}
            {renderWatchHere(serie)}
          </div>
        </div>
        <button
          type="button"
          className={`serie-list-item-fav ${isFavorite(serie.id) ? 'favorite-active' : ''}`}
          aria-label={favLabel}
          aria-pressed={isFavorite(serie.id)}
          onClick={(e) => toggleFavorite(serie.id, e)}
        >
          {isFavorite(serie.id) ? <StarFilled /> : <StarOutlined />}
        </button>
        {renderQuickStatus(serie, 'serie-list-item-fav')}
      </div>
    );
  };

  const renderUniverseListItem = (group: UniverseGroup) => {
    const isExpanded = expandedItemKey === `universe-${group.universoId}`;
    return (
      <div className="universe-list-group">
        <div
          className="universe-list-header"
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          aria-label={group.universoNombre}
          onClick={(e) => toggleUniverse(group.universoId, e)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleUniverse(
                group.universoId,
                e as unknown as React.MouseEvent
              );
            }
          }}
        >
          <GlobalOutlined />
          <span>{group.universoNombre}</span>
          <Tag color="purple" className="catalogo-tag-flat">
            {interpolateMessage(t('catalogo.universeTitles'), {
              n: String(group.series.length),
            })}
          </Tag>
          {isExpanded ? <UpOutlined /> : <DownOutlined />}
        </div>
        {isExpanded &&
          group.series.map((serie) => (
            <div
              key={serie.id}
              className={`serie-list-item serie-list-item--${serie.tipo} serie-list-item--universe`}
              role="button"
              tabIndex={0}
              aria-label={serie.titulo}
              onClick={() => handleCardClick(serie.id, serie.titulo)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(serie.id, serie.titulo);
                }
              }}
            >
              <div className="serie-list-item-cover">
                {cardImageUrl(serie) ? (
                  <Image
                    src={cardImageUrl(serie)!}
                    alt=""
                    fill
                    sizes="48px"
                    quality={50}
                    fetchPriority="low"
                    unoptimized={isDirectServedImageUrl(cardImageUrl(serie))}
                    style={{
                      objectFit: 'cover',
                      objectPosition: serie.imagePosition || 'center',
                    }}
                  />
                ) : (
                  <div className="catalogo-fallback-cover" />
                )}
              </div>
              <div className="serie-list-item-content">
                <span className="serie-list-item-title">{serie.titulo}</span>
                <div className="serie-list-item-meta">
                  <Tag
                    color={getColorByType(serie.tipo)}
                    className="catalogo-tag-flat"
                  >
                    {serie.tipo.toUpperCase()}
                  </Tag>
                  <span>
                    <CountryFlag code={serie.paisCode} size="small" />{' '}
                    {serie.pais}
                  </span>
                  {serie.anio > 0 && <span>{serie.anio}</span>}
                  {serie.rating != null && serie.rating > 0 && (
                    <Tag color="gold" className="catalogo-tag-flat">
                      {serie.rating}
                    </Tag>
                  )}
                </div>
              </div>
              <button
                type="button"
                className={`serie-list-item-fav ${isFavorite(serie.id) ? 'favorite-active' : ''}`}
                aria-label={
                  isFavorite(serie.id)
                    ? t('catalogo.removeFavorite')
                    : t('catalogo.addFavorite')
                }
                aria-pressed={isFavorite(serie.id)}
                onClick={(e) => toggleFavorite(serie.id, e)}
              >
                {isFavorite(serie.id) ? <StarFilled /> : <StarOutlined />}
              </button>
            </div>
          ))}
      </div>
    );
  };

  const renderFilterField = (id: string, label: string, control: ReactNode) => (
    <div className="catalogo-filter-field" key={id}>
      <label htmlFor={id}>{label}</label>
      {control}
    </div>
  );

  const renderDetailFilter = (
    id: string,
    label: string,
    value: string | undefined,
    onChange: (value: string | undefined) => void,
    options: Array<{ value: string; label: string }>
  ) =>
    options.length > 0 &&
    renderFilterField(
      id,
      label,
      <Select
        id={id}
        placeholder={label}
        value={value}
        onChange={(next) => {
          onChange(next);
          handleFilterChange();
        }}
        allowClear
        showSearch
        optionFilterProp="label"
        options={options}
      />
    );

  const typeLabels: Record<string, string> = {
    serie: t('seriesHeader.typeSerie'),
    pelicula: t('seriesHeader.typePelicula'),
    corto: t('seriesHeader.typeCorto'),
    especial: t('seriesHeader.typeEspecial'),
    anime: t('seriesHeader.typeAnime'),
    reality: t('seriesHeader.typeReality'),
  };
  const formatLabels: Record<string, string> = {
    regular: t('seriesInfo.formatRegular'),
    vertical: t('seriesInfo.formatVertical'),
  };

  const filtersContent = (
    <div className="catalogo-filter-groups" id="catalogo-filter-fields">
      <fieldset className="catalogo-filter-group">
        <legend>{t('discovery.workFilters')}</legend>
        <div className="catalogo-filter-fields">
          {renderFilterField(
            'catalogo-country',
            t('catalogo.filterCountry'),
            <Select
              id="catalogo-country"
              placeholder={t('catalogo.filterCountry')}
              value={selectedCountry}
              onChange={(value) => {
                setSelectedCountry(value);
                handleFilterChange();
              }}
              allowClear
              showSearch
              options={countries.map((value) => ({ value, label: value }))}
            />
          )}
          {renderFilterField(
            'catalogo-type',
            t('catalogo.filterType'),
            <Select
              id="catalogo-type"
              placeholder={t('catalogo.filterType')}
              value={selectedType}
              onChange={(value) => {
                setSelectedType(value);
                handleFilterChange();
              }}
              allowClear
              options={Object.entries(typeLabels).map(([value, label]) => ({
                value,
                label,
              }))}
            />
          )}
          {renderDetailFilter(
            'catalogo-format',
            t('seriesInfo.fieldFormat'),
            selectedFormat,
            setSelectedFormat,
            detailFilterOptions.formats.map(({ value, label }) => ({
              value,
              label: formatLabels[value] ?? label,
            }))
          )}
          {renderDetailFilter(
            'catalogo-genre',
            t('quickPreview.genres'),
            selectedGenre,
            setSelectedGenre,
            detailFilterOptions.genres
          )}
          {renderDetailFilter(
            'catalogo-language',
            t('quickPreview.language'),
            selectedLanguage,
            setSelectedLanguage,
            detailFilterOptions.languages
          )}
          {renderDetailFilter(
            'catalogo-company',
            t('quickPreview.company'),
            selectedProductionCompany,
            setSelectedProductionCompany,
            detailFilterOptions.companies
          )}
          {renderDetailFilter(
            'catalogo-director',
            t('quickPreview.directors'),
            selectedDirector,
            setSelectedDirector,
            detailFilterOptions.directors
          )}
          {renderDetailFilter(
            'catalogo-actor',
            t('quickPreview.cast'),
            selectedActor,
            setSelectedActor,
            detailFilterOptions.actors
          )}
        </div>
      </fieldset>
      <fieldset className="catalogo-filter-group">
        <legend>{t('discovery.libraryFilters')}</legend>
        <div className="catalogo-filter-fields">
          {renderFilterField(
            'catalogo-status',
            t('catalogo.filterStatus'),
            <Select
              id="catalogo-status"
              placeholder={t('catalogo.filterStatus')}
              value={selectedViewed}
              onChange={(value) => {
                setSelectedViewed(value);
                handleFilterChange();
              }}
              allowClear
              options={[
                { value: 'QUIERO_VER', label: t('tracking.filterWantList') },
                { value: 'VIENDO', label: t('viewStatusToggle.viendo') },
                { value: 'watched', label: t('catalogo.statusWatched') },
                { value: 'unwatched', label: t('catalogo.statusUnwatched') },
                { value: 'RETOMAR', label: t('viewStatusToggle.retomar') },
                { value: 'ABANDONADA', label: t('profile.statAbandoned') },
                { value: 'CANCELADA', label: t('viewStatus.cancelada') },
              ]}
            />
          )}
          {renderFilterField(
            'catalogo-favorites',
            t('catalogo.filterFavorites'),
            <Select
              id="catalogo-favorites"
              placeholder={t('catalogo.filterFavorites')}
              value={selectedFavorite}
              onChange={(value) => {
                setSelectedFavorite(value);
                handleFilterChange();
              }}
              allowClear
              options={[
                { value: 'favorites', label: t('catalogo.favoritesOnly') },
              ]}
            />
          )}
        </div>
      </fieldset>
      <fieldset className="catalogo-filter-group">
        <legend>{t('discovery.detailFilters')}</legend>
        <div className="catalogo-filter-fields">
          {renderDetailFilter(
            'catalogo-platform',
            t('contenidoPage.filterPlatform'),
            selectedPlatform,
            setSelectedPlatform,
            availablePlatforms.map((value) => ({ value, label: value }))
          )}
          {renderFilterField(
            'catalogo-tags',
            t('catalogo.filterTags'),
            <Select
              id="catalogo-tags"
              mode="multiple"
              placeholder={t('catalogo.filterTags')}
              value={selectedTags}
              onChange={(value) => {
                setSelectedTags(value);
                handleFilterChange();
              }}
              allowClear
              showSearch
              maxTagCount="responsive"
              optionFilterProp="label"
              options={availableTags.map((tag) => ({
                value: tag.id,
                label: tag.name,
              }))}
            />
          )}
          {renderFilterField(
            'catalogo-rating',
            t('catalogo.filterMinRating'),
            <Select
              id="catalogo-rating"
              placeholder={t('catalogo.filterMinRating')}
              value={minRating > 0 ? minRating : undefined}
              onChange={(value) => {
                setMinRating(value || 0);
                handleFilterChange();
              }}
              allowClear
              options={[5, 6, 7, 8, 9, 10].map((value) => ({
                value,
                label: `${value}+`,
              }))}
            />
          )}
          {renderFilterField(
            'catalogo-year-from',
            t('catalogo.filterFrom'),
            <Select
              id="catalogo-year-from"
              placeholder={t('catalogo.filterFrom')}
              value={yearFrom}
              onChange={(value) => {
                setYearFrom(value);
                handleFilterChange();
              }}
              allowClear
              options={yearOptions.map((value) => ({ value, label: value }))}
            />
          )}
          {renderFilterField(
            'catalogo-year-to',
            t('catalogo.filterTo'),
            <Select
              id="catalogo-year-to"
              placeholder={t('catalogo.filterTo')}
              value={yearTo}
              onChange={(value) => {
                setYearTo(value);
                handleFilterChange();
              }}
              allowClear
              options={yearOptions.map((value) => ({ value, label: value }))}
            />
          )}
        </div>
      </fieldset>
    </div>
  );

  const activeFilterChips: Array<{
    key: string;
    label: string;
    clear: () => void;
  }> = [];
  const addFilterChip = (
    key: string,
    value: string | number | null | undefined,
    label: string,
    clear: () => void
  ) => {
    if (value) activeFilterChips.push({ key, label, clear });
  };
  addFilterChip('search', searchTerm, searchTerm, () => setSearchTerm(''));
  addFilterChip(
    'country',
    selectedCountry,
    t('catalogo.filterCountryLabel', { value: selectedCountry ?? '' }),
    () => setSelectedCountry(undefined)
  );
  addFilterChip(
    'type',
    selectedType,
    t('catalogo.filterTypeLabel', {
      value: typeLabels[selectedType ?? ''] ?? selectedType ?? '',
    }),
    () => setSelectedType(undefined)
  );
  addFilterChip(
    'format',
    selectedFormat,
    t('catalogo.filterFormatLabel', {
      value: formatLabels[selectedFormat ?? ''] ?? selectedFormat ?? '',
    }),
    () => setSelectedFormat(undefined)
  );
  addFilterChip(
    'genre',
    selectedGenre,
    t('catalogo.filterGenreLabel', { value: selectedGenre ?? '' }),
    () => setSelectedGenre(undefined)
  );
  addFilterChip(
    'language',
    selectedLanguage,
    t('catalogo.filterLanguageLabel', { value: selectedLanguage ?? '' }),
    () => setSelectedLanguage(undefined)
  );
  addFilterChip(
    'company',
    selectedProductionCompany,
    t('catalogo.filterProductionLabel', {
      value: selectedProductionCompany ?? '',
    }),
    () => setSelectedProductionCompany(undefined)
  );
  addFilterChip(
    'director',
    selectedDirector,
    t('catalogo.filterDirectorLabel', { value: selectedDirector ?? '' }),
    () => setSelectedDirector(undefined)
  );
  addFilterChip(
    'actor',
    selectedActor,
    t('catalogo.filterActorLabel', { value: selectedActor ?? '' }),
    () => setSelectedActor(undefined)
  );
  addFilterChip(
    'platform',
    selectedPlatform,
    `${t('contenidoPage.filterPlatform')}: ${selectedPlatform ?? ''}`,
    () => setSelectedPlatform(undefined)
  );
  const statusLabels: Record<string, string> = {
    QUIERO_VER: t('tracking.filterWantList'),
    VIENDO: t('viewStatusToggle.viendo'),
    watched: t('catalogo.statusWatched'),
    unwatched: t('catalogo.statusUnwatched'),
    RETOMAR: t('viewStatusToggle.retomar'),
    ABANDONADA: t('profile.statAbandoned'),
    CANCELADA: t('viewStatus.cancelada'),
  };
  addFilterChip(
    'status',
    selectedViewed,
    statusLabels[selectedViewed ?? ''] ?? selectedViewed ?? '',
    () => setSelectedViewed(undefined)
  );
  addFilterChip('favorite', selectedFavorite, t('catalogo.favoritesOnly'), () =>
    setSelectedFavorite(undefined)
  );
  const quickFilter = QUICK_FILTER_CHIPS.find(
    (item) => item.value === selectedQuickFilter
  );
  if (quickFilter)
    addFilterChip('quick', selectedQuickFilter, t(quickFilter.labelKey), () =>
      setSelectedQuickFilter(null)
    );
  addFilterChip('letter', selectedLetter, `A–Z: ${selectedLetter ?? ''}`, () =>
    setSelectedLetter(null)
  );
  addFilterChip(
    'rating',
    minRating,
    `${t('catalogo.filterMinRating')}: ${minRating}+`,
    () => setMinRating(0)
  );
  addFilterChip(
    'from',
    yearFrom,
    `${t('catalogo.filterFrom')}: ${yearFrom ?? ''}`,
    () => setYearFrom(undefined)
  );
  addFilterChip(
    'to',
    yearTo,
    `${t('catalogo.filterTo')}: ${yearTo ?? ''}`,
    () => setYearTo(undefined)
  );
  selectedTags.forEach((tagId) => {
    const tag = availableTags.find((item) => item.id === tagId);
    addFilterChip(
      `tag-${tagId}`,
      tagId,
      t('catalogo.filterTagLabel', { name: tag?.name ?? String(tagId) }),
      () => setSelectedTags((previous) => previous.filter((id) => id !== tagId))
    );
  });

  return (
    <>
      <SectionHeader
        as="h1"
        size="lg"
        title={t('catalogo.pageTitle')}
        subtitle={t('catalogo.pageSubtitle')}
      />
      <AboutContentNotice />
      <PanelCard className="catalogo-discovery" padding="md" variant="flat">
        <div className="catalogo-discovery-heading">
          <h2>{t('discovery.filtersTitle')}</h2>
          <p>{t('discovery.filtersHint')}</p>
        </div>
        {/* Toolbar: búsqueda + acciones */}
        <div className="catalogo-toolbar">
          <div className="catalogo-toolbar-left">
            <Input
              placeholder={t('catalogo.searchPlaceholder')}
              aria-label={t('catalogo.searchPlaceholder')}
              prefix={<SearchOutlined />}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleFilterChange();
              }}
              allowClear
              className="catalogo-search"
            />
            <Button
              icon={<FilterOutlined />}
              aria-expanded={filtersVisible}
              aria-controls="catalogo-filter-fields"
              onClick={() => setFiltersVisible(!filtersVisible)}
              className={hasActiveFilters ? 'catalogo-filter-btn-active' : ''}
            >
              {t('catalogo.filtersButton')}
              {activeFilterChips.length > 0
                ? ` (${activeFilterChips.length})`
                : ''}
            </Button>
            {viewMode !== 'carousel' && (
              <Tooltip title={t('catalogo.alphaFilterTooltip')}>
                <Button
                  icon={<SortAscendingOutlined />}
                  aria-label={t('catalogo.alphaFilterTooltip')}
                  aria-pressed={showAlphaIndex}
                  onClick={() => {
                    setShowAlphaIndex(!showAlphaIndex);
                    if (showAlphaIndex) {
                      setSelectedLetter(null);
                      handleFilterChange();
                    }
                  }}
                  className={selectedLetter ? 'catalogo-filter-btn-active' : ''}
                  type={showAlphaIndex ? 'primary' : 'default'}
                />
              </Tooltip>
            )}
          </div>
        </div>

        {viewMode !== 'carousel' && (
          <div
            className="catalogo-quick-filters"
            role="group"
            aria-label={t('catalogo.quickFiltersLabel')}
          >
            {QUICK_FILTER_CHIPS.map(({ value, icon: Icon, labelKey }) => (
              <button
                key={value}
                type="button"
                className={`catalogo-quick-chip catalogo-quick-chip--${value}${selectedQuickFilter === value ? ' catalogo-quick-chip--active' : ''}`}
                aria-pressed={selectedQuickFilter === value}
                onClick={() => {
                  setSelectedQuickFilter((prev) =>
                    prev === value ? null : value
                  );
                  handleFilterChange();
                }}
              >
                <Icon /> {t(labelKey)}
              </button>
            ))}
          </div>
        )}

        {activeFilterChips.length > 0 && (
          <div
            className="catalogo-active-filters"
            aria-label={t('catalogo.filteringBy')}
          >
            <span className="catalogo-active-filters-label">
              {t('catalogo.filteringBy')}
            </span>
            {activeFilterChips.map((chip) => (
              <Tag
                key={chip.key}
                closable
                onClose={() => {
                  chip.clear();
                  handleFilterChange();
                }}
              >
                {chip.label}
              </Tag>
            ))}
            <Button type="link" size="small" onClick={clearFilters}>
              {t('catalogo.clearAllFilters')}
            </Button>
          </div>
        )}

        {/* Panel de filtros colapsable */}
        {isMobile ? (
          <Drawer
            title={t('catalogo.drawerTitle')}
            placement="bottom"
            open={filtersVisible}
            onClose={() => setFiltersVisible(false)}
            size="default"
            className="catalogo-filters-drawer"
            footer={
              <div className="catalogo-filter-footer">
                <Button onClick={clearFilters} disabled={!hasActiveFilters}>
                  {t('catalogo.filterClear')}
                </Button>
                <Button type="primary" onClick={() => setFiltersVisible(false)}>
                  {t('quickPreview.close')}
                </Button>
              </div>
            }
          >
            {filtersContent}
          </Drawer>
        ) : (
          filtersVisible && (
            <div className="catalogo-filters">{filtersContent}</div>
          )
        )}

        {/* Índice alfabético */}
        {showAlphaIndex && viewMode !== 'carousel' && (
          <div
            className="catalogo-alpha-index"
            role="group"
            aria-label={t('catalogo.alphaFilterTooltip')}
          >
            {ALPHABET.map((letter) => {
              const isAvailable = availableLetters.has(letter);
              const isActive = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  className={`catalogo-alpha-btn${isActive ? ' catalogo-alpha-btn--active' : ''}${!isAvailable ? ' catalogo-alpha-btn--disabled' : ''}`}
                  disabled={!isAvailable}
                  aria-pressed={isActive}
                  type="button"
                  onClick={() => {
                    setSelectedLetter(isActive ? null : letter);
                    handleFilterChange();
                  }}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        )}
      </PanelCard>

      <div className="catalogo-results-toolbar">
        <span className="catalogo-count" role="status" aria-live="polite">
          {filteredSeries.length === series.length
            ? interpolateMessage(t('catalogo.titlesCount'), {
                n: String(series.length),
              })
            : interpolateMessage(t('catalogo.filteredCount'), {
                from: String(filteredSeries.length),
                total: String(series.length),
              })}
        </span>
        {viewMode !== 'carousel' && (
          <Select
            value={sortBy}
            onChange={(v) => setSortBy(v as SortKey)}
            aria-label={t('catalogo.sortLabel')}
            className="catalogo-sort-select"
            options={[
              { value: 'az', label: t('catalogo.sortAZ') },
              { value: 'za', label: t('catalogo.sortZA') },
              { value: 'year-desc', label: t('catalogo.sortYearNew') },
              { value: 'year-asc', label: t('catalogo.sortYearOld') },
              { value: 'rating-desc', label: t('catalogo.sortRatingDesc') },
            ]}
            popupMatchSelectWidth={false}
          />
        )}
        <Segmented
          aria-label={t('discovery.viewLabel')}
          value={viewMode}
          onChange={(value) => setViewMode(value as ViewMode)}
          options={[
            {
              value: 'grid',
              label: t('ver.viewGrid'),
              icon: <AppstoreOutlined />,
            },
            {
              value: 'list',
              label: t('discovery.viewList'),
              icon: <UnorderedListOutlined />,
            },
            {
              value: 'carousel',
              label: t('ver.viewStreaming'),
              icon: <BarsOutlined />,
            },
          ]}
        />
        {viewMode === 'carousel' && (
          <Tooltip title={t('catalogCarousel.configureButton')}>
            <Button
              icon={<SettingOutlined />}
              onClick={() => setCarouselConfigOpen(true)}
              size={isMobile ? 'small' : 'middle'}
              aria-label={t('catalogCarousel.configureButton')}
            />
          </Tooltip>
        )}
        <Tooltip title={t('catalogoDashboard.fromClassicLink')}>
          <Button
            icon={<DashboardOutlined />}
            onClick={() => router.push('/catalogo/dashboard')}
            size={isMobile ? 'small' : 'middle'}
            aria-label={t('catalogoDashboard.fromClassicLink')}
          />
        </Tooltip>
        {canEdit && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => router.push('/admin/series/nueva')}
            size={isMobile ? 'small' : 'middle'}
            aria-label={t('catalogo.newButton')}
          >
            {/* En mobile el texto desbordaba el viewport (reportado por
             * Flor en feedback #99). Dejamos solo el icono para que la
             * toolbar entre en una sola fila. aria-label preserva
             * accesibilidad. */}
            {!isMobile && t('catalogo.newButton')}
          </Button>
        )}
      </div>

      {/* Carrusel: no pagina (scrollea por fila), curado por categoria en
       *  vez de por pagina/orden global — se salta todo el bloque de
       *  paginacion + grid/list de abajo. */}
      {viewMode === 'carousel' ? (
        <CatalogCarouselView
          series={filteredSeries}
          favoriteIds={favoriteIds}
          isLoggedIn={userRole !== null}
          orderedVisibleIds={carouselPrefs.orderedVisibleIds}
          renderSingleCard={renderSingleCard}
          renderUniverseCard={renderUniverseCard}
          categoryLabel={t}
          scrollPrevLabel={t('catalogCarousel.scrollPrev')}
          scrollNextLabel={t('catalogCarousel.scrollNext')}
          emptyTitle={
            hasActiveFilters
              ? t('catalogo.emptyFiltered')
              : t('catalogo.emptyCatalog')
          }
        />
      ) : /* Grid/List de Series */
      paginatedItems.length > 0 ? (
        <>
          {/* Pagination arriba (espejo del de abajo) — pedido de Flor */}
          <div className="catalogo-pagination catalogo-pagination--top">
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={catalogItems.length}
              onChange={(page, size) => {
                if (size !== pageSize) {
                  setPageSize(size);
                  setCurrentPage(1);
                  syncPageInUrl(1, 'replace');
                } else {
                  setCurrentPage(page);
                  syncPageInUrl(page, 'push');
                }
              }}
              showSizeChanger
              pageSizeOptions={PAGE_SIZE_OPTIONS.map(String)}
              showTotal={(total, range) =>
                interpolateMessage(t('catalogo.paginationTotal'), {
                  from: String(range[0]),
                  to: String(range[1]),
                  total: String(total),
                })
              }
              size={isMobile ? 'small' : 'middle'}
            />
          </div>

          {viewMode === 'grid' ? (
            <Row gutter={[16, 16]} className="catalogo-grid-fade">
              {paginatedItems.map((item, index) => {
                if (item.type === 'universe') {
                  return (
                    <Col
                      xs={12}
                      sm={12}
                      md={8}
                      lg={6}
                      key={`universe-${item.universoId}`}
                    >
                      {renderUniverseCard(item, index)}
                    </Col>
                  );
                }
                return (
                  <Col xs={12} sm={12} md={8} lg={6} key={item.serie.id}>
                    {renderSingleCard(item.serie, index)}
                  </Col>
                );
              })}
            </Row>
          ) : (
            <div className="catalogo-list-view">
              {paginatedItems.map((item) => {
                if (item.type === 'universe') {
                  return (
                    <div key={`universe-${item.universoId}`}>
                      {renderUniverseListItem(item)}
                    </div>
                  );
                }
                return (
                  <div key={item.serie.id}>
                    {renderSingleListItem(item.serie)}
                  </div>
                );
              })}
            </div>
          )}

          {/* Paginación */}
          <div className="catalogo-pagination">
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={catalogItems.length}
              onChange={(page, size) => {
                if (size !== pageSize) {
                  setPageSize(size);
                  setCurrentPage(1);
                  syncPageInUrl(1, 'replace');
                } else {
                  setCurrentPage(page);
                  syncPageInUrl(page, 'push');
                }
              }}
              showSizeChanger
              pageSizeOptions={PAGE_SIZE_OPTIONS.map(String)}
              showTotal={(total, range) =>
                interpolateMessage(t('catalogo.paginationTotal'), {
                  from: String(range[0]),
                  to: String(range[1]),
                  total: String(total),
                })
              }
              size={isMobile ? 'small' : 'middle'}
            />
          </div>
        </>
      ) : (
        <EmptyState
          icon={<InboxOutlined />}
          title={
            hasActiveFilters
              ? t('catalogo.emptyFiltered')
              : t('catalogo.emptyCatalog')
          }
          variant="soft"
          action={
            hasActiveFilters && (
              <Button type="primary" onClick={clearFilters}>
                {t('catalogo.clearAllFilters')}
              </Button>
            )
          }
        />
      )}

      <ReorderConfigDrawer
        open={carouselConfigOpen}
        onClose={() => setCarouselConfigOpen(false)}
        items={CATALOG_CAROUSEL_CATEGORIES.map((c) => ({
          id: c.id,
          label: t(c.labelKey),
        }))}
        order={carouselPrefs.order}
        hidden={carouselPrefs.hidden}
        onReorder={carouselPrefs.reorder}
        onToggleHidden={carouselPrefs.toggleHidden}
        onReset={carouselPrefs.reset}
        title={t('catalogCarousel.drawerTitle')}
        hint={t('catalogCarousel.drawerHint')}
        resetLabel={t('catalogCarousel.resetButton')}
        dragHandleAria={t('catalogCarousel.dragHandleAria')}
      />

      {/* Modal de vista rapida + hover-preview (portal). Una sola
       *  instancia para toda la pagina. */}
      {quickPreviewOverlays}
    </>
  );
}
