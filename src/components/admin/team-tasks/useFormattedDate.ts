'use client';

import { useMemo } from 'react';
import { useLocale } from '@/lib/providers/LocaleProvider';

/** Fecha corta (o fecha y hora) en el idioma elegido por quien mira. */
export function useFormattedDate(withTime = false) {
  const { locale } = useLocale();
  return useMemo(() => {
    const format = new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      ...(withTime ? { timeStyle: 'short' } : {}),
    });
    return (iso: string) => format.format(new Date(iso));
  }, [locale, withTime]);
}
