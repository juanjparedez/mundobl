'use client';

import { Button, Tag } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { useLocale } from '@/lib/providers/LocaleProvider';
import './SettingsPreview.css';

/**
 * Muestra en vivo de Apariencia: una ficha chica con los mismos tokens que
 * usa la app (acento, superficies, forma, colores de "gratis" y
 * "comunidad"). Es decorativa; no hace nada al tocarla.
 */
export function SettingsPreview() {
  const { t } = useLocale();

  return (
    <div className="settings-preview" aria-hidden="true">
      <div className="settings-preview__poster" />
      <div className="settings-preview__body">
        <span className="settings-preview__eyebrow">
          {t('settings.previewTitle')}
        </span>
        <strong className="settings-preview__title">
          {t('settings.previewSeries')}
        </strong>
        <div className="settings-preview__chips">
          <Tag color="blue">{t('settings.previewType')}</Tag>
          <span className="settings-preview__chip settings-preview__chip--free">
            {t('settings.previewFree')}
          </span>
          <span className="settings-preview__chip settings-preview__chip--community">
            {t('settings.previewCommunity')}
          </span>
        </div>
        <Button
          type="primary"
          size="small"
          icon={<CheckOutlined />}
          tabIndex={-1}
          className="settings-preview__action"
        >
          {t('settings.previewAction')}
        </Button>
      </div>
    </div>
  );
}
