'use client';

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import { SettingsPanel } from '@/components/layout/SettingsPanel/SettingsPanel';
import { useLocale } from '@/lib/providers/LocaleProvider';

interface SettingsPanelContextValue {
  openSettings: () => void;
  closeSettings: () => void;
}

const SettingsPanelContext = createContext<
  SettingsPanelContextValue | undefined
>(undefined);

/**
 * Un solo panel de Ajustes para toda la app. Antes Sidebar, TopBar,
 * BottomNav, la portada y el perfil montaban cada uno su propia copia;
 * ahora todos llaman a `openSettings()` y se abre esta.
 */
export function SettingsPanelProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Al navegar desde adentro del panel (por ejemplo a /notificaciones) se
  // cierra solo, como hacian las copias anteriores.
  useEffect(() => {
    startTransition(() => setOpen(false));
  }, [pathname]);

  const openSettings = useCallback(() => setOpen(true), []);
  const closeSettings = useCallback(() => setOpen(false), []);
  const value = useMemo(
    () => ({ openSettings, closeSettings }),
    [openSettings, closeSettings]
  );

  return (
    <SettingsPanelContext.Provider value={value}>
      {children}
      <SettingsPanel open={open} onClose={closeSettings} />
    </SettingsPanelContext.Provider>
  );
}

export function useSettingsPanel(): SettingsPanelContextValue {
  const { t } = useLocale();
  const context = useContext(SettingsPanelContext);
  if (!context) {
    throw new Error(t('settings.useSettingsPanelError'));
  }
  return context;
}
