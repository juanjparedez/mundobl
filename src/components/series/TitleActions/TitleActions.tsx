'use client';

import { Button } from 'antd';
import { BulbOutlined, ReadOutlined, CommentOutlined } from '@ant-design/icons';
import { SeriesShareButton } from '@/components/common/SeriesShareButton/SeriesShareButton';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { FavoriteButton } from '../FavoriteButton/FavoriteButton';
import { SeriesSubscribeButton } from '../SeriesSubscribeButton/SeriesSubscribeButton';
import { SeriesSuggestionButton } from '../SuggestionModal/SeriesSuggestionButton';
import './TitleActions.css';

interface TitleActionsProps {
  seriesId: number;
  title: string;
  path: string;
}

export function TitleActions({ seriesId, title, path }: TitleActionsProps) {
  const { t } = useLocale();
  return (
    <div
      className="title-actions"
      role="group"
      aria-label={t('titleExperience.quickActions')}
    >
      <SeriesShareButton seriesId={seriesId} title={title} path={path} />
      <SeriesSubscribeButton seriesId={seriesId} showLabel />
      <FavoriteButton showLabel />
      <SeriesSuggestionButton
        seriesId={seriesId}
        seriesTitle={title}
        renderTrigger={(open) => (
          <Button icon={<BulbOutlined />} onClick={open}>
            {t('titleExperience.suggest')}
          </Button>
        )}
      />
      <a href="#series-section-reviews" className="title-actions__link">
        <ReadOutlined aria-hidden="true" />
        {t('seriesDetail.tabReviews')}
      </a>
      <a href="#series-section-comments" className="title-actions__link">
        <CommentOutlined aria-hidden="true" />
        {t('seriesDetail.tabComments')}
      </a>
    </div>
  );
}
