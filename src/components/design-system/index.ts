/**
 * Design system primitives — usados por cualquier pagina/feature.
 *
 * Convencion:
 * - Componentes 100% genericos. NO contienen texto hardcodeado: cualquier
 *   string visible llega via props/children desde la pagina, ya pasado por
 *   useLocale().t(). Asi mantenemos i18n a 10 locales sin tocar estos.
 * - Estilos via CSS vars (--bg-*, --text-*, --primary-color, --border-*,
 *   --radius-*, --shadow-*). Cada componente lleva overrides bajo
 *   html[data-skin='premium'][data-theme='dark'] cuando hace falta.
 * - El accent (--primary-color) es configurable por el usuario; nunca
 *   hardcodear hex de marca dentro de estos componentes.
 */

export { PanelCard } from './PanelCard/PanelCard';
export type { PanelCardProps } from './PanelCard/PanelCard';

export { PanelModal } from './PanelModal/PanelModal';
export type { PanelModalProps, PanelModalSize } from './PanelModal/PanelModal';

export { SectionHeader } from './SectionHeader/SectionHeader';
export type { SectionHeaderProps } from './SectionHeader/SectionHeader';

export { EmptyState } from './EmptyState/EmptyState';
export type { EmptyStateProps } from './EmptyState/EmptyState';

export { Chip } from './Chip/Chip';
export type { ChipProps, ChipTone } from './Chip/Chip';

export { StatCard } from './StatCard/StatCard';
export type { StatCardProps } from './StatCard/StatCard';

export { ActionCard } from './ActionCard/ActionCard';
export type { ActionCardProps } from './ActionCard/ActionCard';

export { MediaCard } from './MediaCard/MediaCard';
export type { MediaCardProps } from './MediaCard/MediaCard';

export { DataTable } from './DataTable/DataTable';
export type {
  DataTableProps,
  DataTableColumn,
  DataTableColumnRole,
} from './DataTable/DataTable';

export { AutoFitList } from './AutoFitList/AutoFitList';
export type { AutoFitListProps } from './AutoFitList/AutoFitList';

export { DismissibleNotice } from './DismissibleNotice/DismissibleNotice';
export type { DismissibleNoticeProps } from './DismissibleNotice/DismissibleNotice';

export { IconToggle } from './IconToggle/IconToggle';
export type { IconToggleProps } from './IconToggle/IconToggle';

export {
  QuickPreviewProvider,
  useQuickPreview,
} from './QuickPreview/QuickPreviewProvider';
export { useQuickPreviewController } from './QuickPreview/useQuickPreviewController';
export type { QuickPreviewController } from './QuickPreview/useQuickPreviewController';
export { QuickPreviewModal } from './QuickPreview/QuickPreviewModal';
export type {
  QuickPreviewData,
  QuickPreviewChip,
  QuickPreviewChipGroup,
  QuickPreviewFact,
  QuickPreviewAction,
  QuickPreviewLabels,
  QuickPreviewApi,
  PreviewFactory,
  CardPreviewBinding,
  ListPreviewBinding,
} from './QuickPreview/quickPreviewTypes';

export { VirtualGrid } from './VirtualGrid/VirtualGrid';
export type { VirtualGridProps } from './VirtualGrid/VirtualGrid';
