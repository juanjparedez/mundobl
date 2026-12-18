'use client';

import { updateNavigationUrl } from '@/lib/navigation-history';
import { useHistoryScroll } from '@/hooks/useHistoryScroll';
import { WATCH_PROVIDERS } from '@/lib/external-watch-links';

import {
  startTransition,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  Button,
  Checkbox,
  Input,
  Select,
  Popconfirm,
  Segmented,
  Tooltip,
  Tag,
} from 'antd';
import {
  PlayCircleFilled,
  PlusOutlined,
  SearchOutlined,
  DisconnectOutlined,
  AppstoreOutlined,
  BarsOutlined,
  SettingOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { CountryFlag } from '@/components/common/CountryFlag/CountryFlag';
import {
  MediaCard,
  EmptyState,
  SectionHeader,
  VirtualGrid,
  useQuickPreviewController,
} from '@/components/design-system';
import { AboutContentNotice } from '@/components/common/AboutContentNotice/AboutContentNotice';
import type { QuickPreviewData } from '@/components/design-system';
import { useMessage } from '@/hooks/useMessage';
import { useViewerCountry } from '@/hooks/useViewerCountry';
import { playableCountIn, type PlayabilitySummary } from '@/lib/availability';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { isDirectServedImageUrl, cardImageUrl } from '@/lib/image-helpers';
import { getVerUrl, getSeriesUrl } from '@/lib/slug';
import { HeroBillboard } from '@/components/streaming/HeroBillboard/HeroBillboard';
import {
  MediaCarousel,
  type CarouselMediaItem,
} from '@/components/streaming/MediaCarousel/MediaCarousel';
import { useReorderablePrefs } from '@/components/carousel/useReorderablePrefs';
import { ReorderConfigDrawer } from '@/components/carousel/ReorderConfigDrawer/ReorderConfigDrawer';
import { VER_CAROUSEL_CATEGORIES } from './carousel/verCarouselCategories';

const VER_CAROUSEL_CATEGORY_IDS = VER_CAROUSEL_CATEGORIES.map((c) => c.id);

function useStoredBoolean(key: string, defaultValue: boolean) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      const restored = raw === null ? defaultValue : raw === 'true';
      startTransition(() => setValue(restored));
    } catch {
      // Las preferencias siguen funcionando durante esta visita sin storage.
    }
  }, [key, defaultValue]);

  const toggle = () => {
    const next = !value;
    setValue(next);
    try {
      window.localStorage.setItem(key, String(next));
    } catch {
      // No se pierde la eleccion actual si el navegador bloquea el guardado.
    }
  };

  return [value, toggle] as const;
}

interface VerItem extends CarouselMediaItem {
  catalogScope: string;
  origin: string;
  createdAt?: string;
  linkedSeries: { id: number; title: string } | null;
}

/** Lo que manda el servidor: sin el conteo, que depende del visitante. */
type VerSourceItem = Omit<VerItem, 'playableEpisodes'> & {
  playability: PlayabilitySummary;
};

/**
 * La serie tiene embeds que no andan en este mercado, pero no esta
 * bloqueada del todo. Se pide `playableEpisodes` definido a proposito:
 * si el sondeo nunca corrio, el campo llega undefined y no queremos
 * inventar un aviso sobre datos que no tenemos.
 */
/** Solo lo que esta en el catalogo tiene ficha en /series. */
function isCatalogItem(item: CarouselMediaItem): boolean {
  return (
    'origin' in item &&
    'catalogScope' in item &&
    item.origin === 'CURATED' &&
    item.catalogScope === 'PERSONAL'
  );
}

function isPartiallyUnavailable(item: VerItem): boolean {
  return (
    typeof item.playableEpisodes === 'number' &&
    item.playableEpisodes > 0 &&
    item.playableEpisodes < item.episodesWithEmbed
  );
}

/**
 * No se puede mirar NI UN episodio desde este mercado.
 *
 * Es distinto de `geoRestrictedCore`: aquel es un flag por serie sobre
 * los 7 mercados core juntos, y este es el veredicto del mercado que
 * esta mirando. Una serie disponible en US pero bloqueada en AR tiene el
 * flag en false y aca da true.
 *
 * Existia el aviso de "faltan algunos" y el de bloqueo total por flag,
 * pero justo el peor caso se colaba por el medio: `isPartiallyUnavailable`
 * pide `playableEpisodes > 0`, asi que una serie con 0 reproducibles y el
 * flag apagado se mostraba como cualquier otra y no arrancaba un solo
 * episodio. Paso de verdad con Bad Buddy, 2gether, Cherry Magic y A Tale
 * of Thousand Stars.
 */
function isFullyUnavailableHere(item: VerItem): boolean {
  return (
    typeof item.playableEpisodes === 'number' &&
    item.episodesWithEmbed > 0 &&
    item.playableEpisodes === 0
  );
}

interface VerPageProps {
  items: VerSourceItem[];
}

export function VerPage({ items: sourceItems }: VerPageProps) {
  // Los avisos de "faltan capitulos" o "no se ve desde tu pais" usan el
  // pais real del visitante. Hasta saberlo solo cuentan los bloqueos que
  // valen en todos lados.
  const viewerCountry = useViewerCountry();
  const items = useMemo<VerItem[]>(
    () =>
      sourceItems.map(({ playability, ...item }) => ({
        ...item,
        playableEpisodes: playableCountIn(
          item.episodesWithEmbed,
          playability,
          viewerCountry
        ),
      })),
    [sourceItems, viewerCountry]
  );
  const { data: session, status } = useSession();
  const isAuthenticated = status === 'authenticated';
  const isAdmin = session?.user?.role === 'ADMIN';
  const router = useRouter();
  const message = useMessage();
  const { t } = useLocale();

  const [search, setSearch] = useState('');
  const [country, setCountry] = useState<string | null>(null);
  const [platform, setPlatform] = useState<string | null>(null);
  const [onlyCurated, setOnlyCurated] = useState(false);
  const [viewMode, setViewMode] = useState<'streaming' | 'grid'>('streaming');
  const [filtersReady, setFiltersReady] = useState(false);
  useEffect(() => {
    const restore = () => {
      if (window.location.pathname !== '/ver') return;
      const params = new URLSearchParams(window.location.search);
      startTransition(() => {
        setSearch(params.get('q') ?? '');
        setCountry(params.get('country'));
        setPlatform(params.get('platform'));
        setOnlyCurated(params.get('curated') === '1');
        setViewMode(params.get('view') === 'grid' ? 'grid' : 'streaming');
        setFiltersReady(true);
      });
    };
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);
  const filterQuery = new URLSearchParams();
  if (search) filterQuery.set('q', search);
  if (country) filterQuery.set('country', country);
  if (platform) filterQuery.set('platform', platform);
  if (onlyCurated) filterQuery.set('curated', '1');
  if (viewMode === 'grid') filterQuery.set('view', 'grid');
  const query = filterQuery.toString();
  useEffect(() => {
    if (!filtersReady || window.location.pathname !== '/ver') return;
    const next = query ? '/ver?' + query : '/ver';
    if (next !== window.location.pathname + window.location.search) {
      updateNavigationUrl(next + window.location.hash);
    }
  }, [filtersReady, query]);
  useHistoryScroll(filtersReady, query);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [carouselConfigOpen, setCarouselConfigOpen] = useState(false);

  const [heroCollapsed, toggleHero] = useStoredBoolean(
    'ver-hero-collapsed',
    false
  );
  const [searchOpen, toggleSearch] = useStoredBoolean('ver-search-open', true);

  const carouselPrefs = useReorderablePrefs(
    'ver-carousel-prefs',
    VER_CAROUSEL_CATEGORY_IDS
  );

  /**
   * Saca la serie de /ver vaciando los embeds de sus episodios. NO borra
   * la serie: la ficha, los episodios y el progreso de los usuarios
   * quedan intactos. Para borrar de verdad esta /admin/ver.
   */
  const handleRemoveFromVer = async (id: number) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/ver/${id}/remove`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('remove failed');
      message.success(t('ver.removeSuccess'));
      router.refresh();
    } catch (err) {
      console.error(err);
      message.error(t('ver.removeError'));
    } finally {
      setDeletingId(null);
    }
  };

  const countries = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.country?.name && set.add(i.country.name));
    return Array.from(set).sort();
  }, [items]);

  const platforms = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.platforms.forEach((p) => set.add(p)));
    return Array.from(set).sort();
  }, [items]);

  // El input se actualiza al instante y la grilla se recalcula con
  // prioridad baja: tipear rapido no espera a que se re-renderice todo.
  const deferredSearch = useDeferredValue(search);
  const filtered = useMemo(() => {
    const normalize = (value: string) =>
      value
        .normalize('NFKD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase();
    const q = normalize(deferredSearch.trim());
    return items.filter((i) => {
      if (
        q &&
        !normalize(
          [i.title, ...i.channels, ...i.platforms, i.country?.name ?? ''].join(
            ' '
          )
        ).includes(q)
      )
        return false;
      if (country && i.country?.name !== country) return false;
      if (platform && !i.platforms.includes(platform)) return false;
      if (onlyCurated && i.origin !== 'CURATED') return false;
      return true;
    });
  }, [items, deferredSearch, country, platform, onlyCurated]);

  // Serie destacada para el Hero Billboard (ej: 2gether, We Are o la primera
  // con poster). Se excluyen las geo-restringidas: no tiene sentido dedicar
  // el lugar mas visible de la pagina a algo que la mayoria no puede mirar
  // (bug real: "2gether" estaba hardcodeada como primera preferencia y es
  // justo una de las series bloqueadas en el mercado core).
  const featured = useMemo(() => {
    const eligible = items.filter((i) => !i.geoRestrictedCore);
    return (
      eligible.find(
        (i) =>
          i.imageUrl &&
          (i.title.toLowerCase().includes('2gether') ||
            i.title.toLowerCase().includes('we are') ||
            i.title.toLowerCase().includes('cutie pie'))
      ) ||
      eligible.find((i) => i.imageUrl) ||
      eligible[0] ||
      items[0]
    );
  }, [items]);

  // Filas de carrusel: pool curado en verCarouselCategories.ts, orden y
  // visibilidad los elige el usuario via ReorderConfigDrawer (persistido
  // en localStorage por useReorderablePrefs). Se descartan las filas que
  // quedan vacias para esta base de datos.
  const carouselRows = useMemo(() => {
    return carouselPrefs.orderedVisibleIds
      .map((id) => VER_CAROUSEL_CATEGORIES.find((c) => c.id === id))
      .filter((c): c is (typeof VER_CAROUSEL_CATEGORIES)[number] => !!c)
      .map((category) => {
        const rowItems = [...items].filter(category.filter);
        if (category.sort) rowItems.sort(category.sort);
        const Icon = category.icon;
        // El elemento se arma aca y no en el render: asi la fila memoizada
        // (MediaCarousel es memo) no se re-renderiza por un icono "nuevo".
        return { category, rowItems, icon: <Icon /> };
      })
      .filter((row) => row.rowItems.length > 0);
  }, [items, carouselPrefs.orderedVisibleIds]);

  const isFiltering = Boolean(search || country || platform || onlyCurated);
  const clearFilters = () => {
    setSearch('');
    setCountry(null);
    setPlatform(null);
    setOnlyCurated(false);
  };

  // ─── Vista rapida ──────────────────────────────────────────────────
  // Misma mecanica que en /catalogo: sinopsis, plataformas y datos sin
  // salir de la fila. Los chips de pais y plataforma aplican el filtro de
  // esta misma pagina, asi el preview tambien sirve para navegar.
  const quickPreviewLabels = useMemo(
    () => ({
      close: t('quickPreview.close'),
      synopsis: t('quickPreview.synopsis'),
      noSynopsis: t('quickPreview.noSynopsis'),
      moreInfo: t('quickPreview.moreInfo'),
    }),
    [t]
  );

  const buildPreview = useCallback(
    (item: CarouselMediaItem): QuickPreviewData => ({
      id: String(item.id),
      title: item.title,
      imageUrl: cardImageUrl(item),
      coverAspect: '16:9',
      badges: [
        { key: 'type', label: item.type, color: 'purple' },
        ...(item.geoRestrictedCore
          ? [
              {
                key: 'geo',
                label: t('ver.geoRestrictedBadge'),
                color: 'warning',
              },
            ]
          : []),
      ],
      meta: (
        <>
          {item.country && (
            <span>
              {item.country.code && <CountryFlag code={item.country.code} />}{' '}
              {item.country.name}
            </span>
          )}
          {item.year && <span>{item.year}</span>}
          <span>
            {t('ver.cardEpisodesBadge', { count: item.episodesWithEmbed })}
          </span>
        </>
      ),
      synopsis: item.synopsis,
      facts: [
        ...(item.year
          ? [{ key: 'year', label: t('quickPreview.year'), value: item.year }]
          : []),
        ...(item.channels[0]
          ? [
              {
                key: 'channel',
                label: t('quickPreview.company'),
                value: item.channels[0],
              },
            ]
          : []),
      ],
      chipGroups: [
        {
          key: 'platforms',
          label: t('quickPreview.platforms'),
          chips: item.platforms.map((p) => ({
            key: `platform-${p}`,
            label: p,
            onSelect: () => setPlatform(p),
          })),
        },
        ...(item.country
          ? [
              {
                key: 'country',
                label: t('quickPreview.country'),
                chips: [
                  {
                    key: `country-${item.country.name}`,
                    label: item.country.name,
                    onSelect: () => setCountry(item.country?.name ?? null),
                  },
                ],
              },
            ]
          : []),
      ],
      actions: [
        {
          key: 'watch',
          label: t('quickPreview.watchNow'),
          icon: <PlayCircleFilled />,
          variant: 'primary' as const,
          href: getVerUrl(item.id, item.title),
        },
        // La ficha existe solo para lo que esta en el catalogo.
        ...(isCatalogItem(item)
          ? [
              {
                key: 'detail',
                label: t('quickPreview.fullDetail'),
                icon: <InfoCircleOutlined />,
                iconOnlyOnHoverCard: true,
                href: getSeriesUrl(item.id, item.title),
              },
            ]
          : []),
      ],
    }),
    [t]
  );

  const previewApi = useQuickPreviewController({
    labels: quickPreviewLabels,
  });
  // Estable entre renders: abrir o cerrar el hover-preview cambia el estado
  // de esta pagina, y sin esto cada hover re-renderizaba todas las filas.
  const { openPreview, previewTriggerProps, hoverCapable } = previewApi;
  const previewBinding = useMemo(
    () => ({
      api: { openPreview, previewTriggerProps, hoverCapable },
      build: buildPreview,
      openLabel: t('quickPreview.open'),
    }),
    [openPreview, previewTriggerProps, hoverCapable, buildPreview, t]
  );
  const episodesBadgeLabel = useCallback(
    (count: number) => t('ver.cardEpisodesBadge', { count }),
    [t]
  );

  return (
    <div className="ver-content">
      <SectionHeader
        as="h1"
        size="lg"
        title={t('ver.pageTitle')}
        subtitle={t('ver.pageSubtitle')}
        actions={
          isAuthenticated && (
            <Link href="/ver/agregar" prefetch={false}>
              <Button type="primary" icon={<PlusOutlined />}>
                {t('ver.contributeButton')}
              </Button>
            </Link>
          )
        }
      />
      <AboutContentNotice />
      <section
        className="ver-discovery"
        aria-label={t('discovery.filtersTitle')}
      >
        <div className="ver-control-bar">
          <div className="ver-search-row">
            <Tooltip
              title={
                searchOpen
                  ? t('ver.searchHideTooltip')
                  : t('ver.searchShowTooltip')
              }
            >
              <Button
                icon={<SearchOutlined />}
                type={searchOpen ? 'primary' : 'default'}
                onClick={toggleSearch}
                aria-expanded={searchOpen}
                aria-controls="ver-search"
                aria-label={
                  searchOpen
                    ? t('ver.searchHideTooltip')
                    : t('ver.searchShowTooltip')
                }
              />
            </Tooltip>
            {searchOpen && (
              <Input
                id="ver-search"
                prefix={<SearchOutlined />}
                placeholder={t('ver.searchPlaceholder')}
                aria-label={t('ver.searchPlaceholder')}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                allowClear
                size="large"
                className="ver-control-bar__search"
              />
            )}
          </div>
          <div className="ver-control-bar__filters">
            <div className="ver-filter-field">
              <label htmlFor="ver-country">{t('quickPreview.country')}</label>
              <Select
                id="ver-country"
                allowClear
                showSearch
                placeholder={t('ver.countryPlaceholder')}
                value={country}
                onChange={setCountry}
                className="ver-filter-select"
                options={countries.map((value) => ({ label: value, value }))}
              />
            </div>
            <div className="ver-filter-field">
              <label htmlFor="ver-platform">
                {t('quickPreview.platforms')}
              </label>
              <Select
                id="ver-platform"
                allowClear
                placeholder={t('ver.platformPlaceholder')}
                value={platform}
                onChange={setPlatform}
                className="ver-filter-select"
                options={platforms.map((value) => ({ label: value, value }))}
              />
            </div>
            <Checkbox
              className="ver-curated-filter"
              checked={onlyCurated}
              onChange={(event) => setOnlyCurated(event.target.checked)}
            >
              {t('ver.onlyCuratedLabel')}
            </Checkbox>
          </div>
        </div>
        {isFiltering && (
          <div
            className="ver-active-filters"
            aria-label={t('catalogo.filteringBy')}
          >
            <span>{t('catalogo.filteringBy')}</span>
            {search && (
              <Tag closable onClose={() => setSearch('')}>
                {search}
              </Tag>
            )}
            {country && (
              <Tag closable onClose={() => setCountry(null)}>
                {country}
              </Tag>
            )}
            {platform && (
              <Tag closable onClose={() => setPlatform(null)}>
                {platform}
              </Tag>
            )}
            {onlyCurated && (
              <Tag closable onClose={() => setOnlyCurated(false)}>
                {t('ver.onlyCuratedLabel')}
              </Tag>
            )}
            <Button type="link" size="small" onClick={clearFilters}>
              {t('ver.clearFilters')}
            </Button>
          </div>
        )}
      </section>

      <nav
        className="ver-provider-links"
        aria-label={t('playerRecovery.browseExternal')}
      >
        <span>{t('playerRecovery.browseExternal')}</span>
        {WATCH_PROVIDERS.map((name) => (
          <Link key={name} prefetch={false} href={`/catalogo?platform=${name}`}>
            {name}
          </Link>
        ))}
      </nav>

      <div className="ver-results-toolbar">
        <span className="ver-results-count" role="status" aria-live="polite">
          {isFiltering
            ? t('catalogo.filteredCount', {
                from: filtered.length,
                total: items.length,
              })
            : t('catalogo.titlesCount', { n: items.length })}
        </span>
        <Segmented
          aria-label={t('discovery.viewLabel')}
          value={viewMode}
          onChange={(value) => setViewMode(value as 'streaming' | 'grid')}
          options={[
            {
              label: t('ver.viewStreaming'),
              value: 'streaming',
              icon: <BarsOutlined />,
            },
            {
              label: t('ver.viewGrid'),
              value: 'grid',
              icon: <AppstoreOutlined />,
            },
          ]}
        />
        {viewMode === 'streaming' && !isFiltering && (
          <Tooltip title={t('ver.configureButton')}>
            <Button
              icon={<SettingOutlined />}
              onClick={() => setCarouselConfigOpen(true)}
              aria-label={t('ver.configureButton')}
            />
          </Tooltip>
        )}
      </div>

      {/* Hero Billboard Principal (cuando no hay filtro activo y en modo streaming) */}
      {!isFiltering && viewMode === 'streaming' && featured && (
        <HeroBillboard
          featured={featured}
          collapsed={heroCollapsed}
          onToggleCollapse={toggleHero}
          spotlightBadgeLabel={t('ver.heroSpotlightBadge')}
          youtubeTagLabel={t('ver.heroYoutubeTag')}
          vimeoTagLabel={t('ver.heroVimeoTag')}
          episodesBadgeLabel={t('ver.heroEpisodesBadge', {
            count: featured.episodesWithEmbed,
          })}
          playButtonLabel={t('ver.heroPlayButton')}
          infoButtonLabel={t('ver.heroInfoButton')}
          collapseTooltip={t('ver.heroCollapseTooltip')}
          expandTooltip={t('ver.heroExpandTooltip')}
          geoRestrictedLabel={t('ver.geoRestrictedBadge')}
          quickViewLabel={t('quickPreview.open')}
          onQuickView={() =>
            previewApi.openPreview(() => buildPreview(featured))
          }
        />
      )}

      <ReorderConfigDrawer
        open={carouselConfigOpen}
        onClose={() => setCarouselConfigOpen(false)}
        items={VER_CAROUSEL_CATEGORIES.map((c) => ({
          id: c.id,
          label: t(c.labelKey),
        }))}
        order={carouselPrefs.order}
        hidden={carouselPrefs.hidden}
        onReorder={carouselPrefs.reorder}
        onToggleHidden={carouselPrefs.toggleHidden}
        onReset={carouselPrefs.reset}
        title={t('ver.drawerTitle')}
        hint={t('ver.drawerHint')}
        resetLabel={t('ver.resetButton')}
        dragHandleAria={t('ver.dragHandleAria')}
      />

      {/* VISTA 1: MODO STREAMING (Carruseles Temáticos) */}
      {viewMode === 'streaming' && !isFiltering && (
        <div className="ver-streaming-view">
          {carouselRows.map(({ category, rowItems, icon }) => (
            <MediaCarousel
              key={category.id}
              title={t(category.labelKey)}
              icon={icon}
              items={rowItems}
              scrollPrevLabel={t('ver.scrollPrev')}
              scrollNextLabel={t('ver.scrollNext')}
              episodesBadgeLabel={episodesBadgeLabel}
              geoRestrictedLabel={t('ver.geoRestrictedBadge')}
              preview={previewBinding}
            />
          ))}
        </div>
      )}

      {/* VISTA 2: MODO REJILLA (o cuando hay un filtro/búsqueda activo) */}
      {(viewMode === 'grid' || isFiltering) && (
        <div className="ver-grid-view">
          <div className="ver-grid-view__head">
            <h2 className="ver-grid-view__title">
              {isFiltering ? t('ver.resultsTitle') : t('ver.allWatchableTitle')}{' '}
              ({filtered.length})
            </h2>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={<SearchOutlined />}
              title={t('ver.emptyDescription')}
              variant="soft"
              action={
                isFiltering && (
                  <Button type="primary" onClick={clearFilters}>
                    {t('ver.clearFilters')}
                  </Button>
                )
              }
            />
          ) : (
            <VirtualGrid
              className="ver-grid"
              items={filtered}
              getKey={(item) => item.id}
              renderItem={(item) => {
                const isDeleting = deletingId === item.id;
                return (
                  <MediaCard
                    href={getVerUrl(item.id, item.title)}
                    imageUrl={cardImageUrl(item)}
                    imageAlt={item.title}
                    unoptimizedImage={isDirectServedImageUrl(
                      cardImageUrl(item)
                    )}
                    aspectRatio="16:9"
                    preview={{
                      api: previewApi,
                      getData: () => buildPreview(item),
                      openLabel: t('quickPreview.open'),
                    }}
                    title={
                      <>
                        {item.country?.code && (
                          <CountryFlag code={item.country.code} />
                        )}{' '}
                        {item.title}
                      </>
                    }
                    subtitle={
                      <>
                        {item.year && <span>{item.year}</span>}
                        {item.country?.name && (
                          <span> · {item.country.name}</span>
                        )}
                        {item.platforms.length > 0 && (
                          <span> · {item.platforms.join(', ')}</span>
                        )}
                        <span>
                          {' '}
                          ·{' '}
                          {t('ver.cardEpisodesBadge', {
                            count: item.episodesWithEmbed,
                          })}
                        </span>
                      </>
                    }
                    description={item.synopsis}
                    overlayTags={
                      // El aviso de bloqueo total gana sobre el parcial:
                      // si no se puede mirar nada, decir "faltan algunos"
                      // seria enganioso.
                      item.geoRestrictedCore ? (
                        <span
                          className="ver-card__georestricted-badge"
                          title={t('ver.geoRestrictedBadge')}
                        >
                          🌍 {t('ver.geoRestrictedBadge')}
                        </span>
                      ) : isFullyUnavailableHere(item) ? (
                        <span
                          className="ver-card__unavailable-badge"
                          title={t('ver.unavailableHereBadge')}
                        >
                          🚫 {t('ver.unavailableHereBadge')}
                        </span>
                      ) : isPartiallyUnavailable(item) ? (
                        <span
                          className="ver-card__partial-badge"
                          title={t('ver.partiallyUnavailableBadge', {
                            count: item.playableEpisodes ?? 0,
                            total: item.episodesWithEmbed,
                          })}
                        >
                          ⚠️{' '}
                          {t('ver.partiallyUnavailableBadge', {
                            count: item.playableEpisodes ?? 0,
                            total: item.episodesWithEmbed,
                          })}
                        </span>
                      ) : undefined
                    }
                    actions={
                      // El boton de borrar que habia aca llamaba a
                      // DELETE /api/series/[id], que borra la serie ENTERA
                      // con cascade. Sobre una serie curada eso se lleva
                      // puesta la ficha de Flor (reseña, rating, cast) solo
                      // para sacar un embed de /ver. Se reemplaza por la
                      // accion acotada: vaciar los embeds. Borrar de verdad
                      // sigue disponible en /admin/ver, con su confirmacion
                      // y solo para aportes.
                      isAdmin && (
                        <Popconfirm
                          title={t('ver.removeConfirmTitle')}
                          description={t('ver.removeConfirmDescription')}
                          onConfirm={() => handleRemoveFromVer(item.id)}
                          okText={t('ver.removeConfirmOk')}
                          cancelText={t('ver.deleteConfirmCancel')}
                          okButtonProps={{ loading: isDeleting }}
                        >
                          <Button
                            type="text"
                            size="small"
                            icon={<DisconnectOutlined />}
                            aria-label={t('ver.removeAriaLabel')}
                          />
                        </Popconfirm>
                      )
                    }
                    footer={
                      <Link
                        href={getVerUrl(item.id, item.title)}
                        prefetch={false}
                      >
                        <Button
                          type="primary"
                          icon={<PlayCircleFilled />}
                          block
                        >
                          {t('ver.cardPlayButton')}
                        </Button>
                      </Link>
                    }
                  />
                );
              }}
            />
          )}
        </div>
      )}

      {/* Modal de vista rapida + hover-preview (portal). */}
      {previewApi.overlays}
    </div>
  );
}
