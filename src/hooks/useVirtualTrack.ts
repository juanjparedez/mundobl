'use client';

import { useCallback, useLayoutEffect, useState } from 'react';
import { useVirtualizer, type VirtualItem } from '@tanstack/react-virtual';

/** Ancho de card y gap de `MediaCarousel.css` en desktop. Solo sirven de
 *  estimacion hasta medir la primera card real: en mobile la card mide
 *  160px y el gap sale del token, asi que lo que vale es lo medido. */
const DEFAULT_METRICS: TrackMetrics = { size: 200, gap: 16, padStart: 4 };

/** Ancho asumido antes de medir (servidor y primer render del cliente).
 *  Tiene que ser el mismo en los dos para que la hidratacion coincida. */
const INITIAL_TRACK_WIDTH = 1280;

interface TrackMetrics {
  /** Ancho de una card. */
  size: number;
  /** Separacion entre cards. */
  gap: number;
  /** Padding izquierdo del track: la primera card arranca ahi. */
  padStart: number;
}

export interface VirtualTrack {
  /** Va en el contenedor flex que envuelve las cards, dentro del track. */
  attachLane: (node: HTMLDivElement | null) => void;
  /** Solo las cards visibles mas unas pocas a cada lado. */
  items: VirtualItem[];
  /** Ancho total de la fila, como si estuvieran todas las cards. */
  totalWidth: number;
  /** Espacio vacio antes de la primera card renderizada. */
  offset: number;
}

/**
 * Virtualizacion horizontal de un carrusel: renderiza solo las cards que
 * entran en el track (mas `overscan` a cada lado) y reserva el ancho del
 * resto, asi el scroll, las flechas y el snap se comportan como si
 * estuvieran todas.
 *
 * Por que: /ver renderizaba 129 cards (la fila "Recien agregadas" las
 * tiene todas) para mostrar ~2 por fila en un celular. Medido el
 * 2026-11-29 con CPU x4: 2,7 s de hilo principal bloqueado al cargar.
 */
export function useVirtualTrack(
  /** El elemento con `overflow-x: auto` (null hasta montar). */
  track: HTMLDivElement | null,
  count: number,
  overscan = 2
): VirtualTrack {
  const [metrics, setMetrics] = useState<TrackMetrics>(DEFAULT_METRICS);
  const [lane, setLane] = useState<HTMLDivElement | null>(null);

  const virtualizer = useVirtualizer({
    count,
    horizontal: true,
    getScrollElement: () => track,
    estimateSize: () => metrics.size,
    gap: metrics.gap,
    scrollMargin: metrics.padStart,
    overscan,
    initialRect: { width: INITIAL_TRACK_WIDTH, height: 0 },
  });

  // Mide la card real (cambia con el breakpoint) y el gap del token.
  const measure = useCallback(() => {
    const card = lane?.firstElementChild;
    if (!track || !lane || !(card instanceof HTMLElement)) return;
    const next: TrackMetrics = {
      size: card.getBoundingClientRect().width,
      gap: parseFloat(getComputedStyle(lane).columnGap) || 0,
      padStart: parseFloat(getComputedStyle(track).paddingLeft) || 0,
    };
    setMetrics((prev) =>
      prev.size === next.size &&
      prev.gap === next.gap &&
      prev.padStart === next.padStart
        ? prev
        : next
    );
  }, [track, lane]);

  useLayoutEffect(() => {
    measure();
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, track]);

  useLayoutEffect(() => {
    virtualizer.measure();
  }, [virtualizer, metrics]);

  const items = virtualizer.getVirtualItems();
  const totalWidth = virtualizer.getTotalSize();
  const offset = items.length > 0 ? items[0].start - metrics.padStart : 0;

  return { attachLane: setLane, items, totalWidth, offset };
}
