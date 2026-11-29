'use client';

import {
  Fragment,
  useCallback,
  useLayoutEffect,
  useState,
  type CSSProperties,
  type Key,
  type ReactNode,
} from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import './VirtualGrid.css';

export interface VirtualGridProps<T> {
  items: T[];
  getKey: (item: T) => Key;
  renderItem: (item: T) => ReactNode;
  /** Clase que define la grilla (`grid-template-columns`, `gap`). Las
   *  columnas se leen de ahi, asi los breakpoints siguen viviendo en CSS. */
  className: string;
  /** Alto estimado de una fila hasta medirla. */
  estimateRowHeight?: number;
  /** Filas extra montadas arriba y abajo de la pantalla. */
  overscanRows?: number;
}

interface GridMetrics {
  columns: number;
  rowGap: number;
  /** Distancia del borde superior de la grilla al del documento. */
  top: number;
}

/**
 * Grilla virtualizada contra el scroll de la ventana: monta solo las filas
 * que estan en pantalla (mas `overscanRows`) y reserva el alto del resto
 * con padding, asi la barra de scroll y la restauracion de posicion se
 * comportan como con la lista completa.
 *
 * Cada fila es un subgrid de la grilla de `className`: las columnas salen
 * del CSS de la pagina y no hay que duplicar breakpoints en JS.
 */
export function VirtualGrid<T>({
  items,
  getKey,
  renderItem,
  className,
  estimateRowHeight = 360,
  overscanRows = 2,
}: VirtualGridProps<T>) {
  const [grid, setGrid] = useState<HTMLDivElement | null>(null);
  const [metrics, setMetrics] = useState<GridMetrics>({
    columns: 1,
    rowGap: 0,
    top: 0,
  });

  const measure = useCallback(() => {
    if (!grid) return;
    const style = getComputedStyle(grid);
    const next: GridMetrics = {
      columns: Math.max(
        1,
        style.gridTemplateColumns.split(' ').filter(Boolean).length
      ),
      rowGap: parseFloat(style.rowGap) || 0,
      top: grid.getBoundingClientRect().top + window.scrollY,
    };
    setMetrics((prev) =>
      prev.columns === next.columns &&
      prev.rowGap === next.rowGap &&
      prev.top === next.top
        ? prev
        : next
    );
  }, [grid]);

  useLayoutEffect(() => {
    // Medir antes del primer paint: si no, se veria un frame con una sola
    // columna hasta que llegue el ResizeObserver.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- medicion de layout
    measure();
    if (!grid) return;
    // El documento cambia de alto cuando algo de arriba de la grilla se
    // abre o se cierra (filtros, avisos): eso mueve `top`.
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [grid, measure]);

  const rowCount = Math.ceil(items.length / metrics.columns);
  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => estimateRowHeight,
    gap: metrics.rowGap,
    overscan: overscanRows,
    scrollMargin: metrics.top,
  });

  const rows = virtualizer.getVirtualItems();
  const total = virtualizer.getTotalSize();
  const before = rows.length > 0 ? rows[0].start - metrics.top : 0;
  const after =
    rows.length > 0 ? total - (rows[rows.length - 1].end - metrics.top) : 0;

  return (
    <div
      ref={setGrid}
      className={`virtual-grid ${className}`}
      style={
        {
          '--virtual-grid-before': `${Math.max(0, before)}px`,
          '--virtual-grid-after': `${Math.max(0, after)}px`,
        } as CSSProperties
      }
    >
      {rows.map((row) => (
        <div
          key={row.key}
          data-index={row.index}
          ref={virtualizer.measureElement}
          className="virtual-grid__row"
        >
          {items
            .slice(
              row.index * metrics.columns,
              (row.index + 1) * metrics.columns
            )
            .map((item) => (
              <Fragment key={getKey(item)}>{renderItem(item)}</Fragment>
            ))}
        </div>
      ))}
    </div>
  );
}
