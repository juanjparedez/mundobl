import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content-metadata';
import { FeedbackClient } from './FeedbackClient/FeedbackClient';

export const metadata: Metadata = pageMetadata({
  title: 'Feedback y Changelog',
  description:
    'Envía tu feedback y consulta los últimos cambios y mejoras de MundoBL.',
  path: '/feedback',
});

export default function FeedbackPage() {
  return (
    <>
      <FeedbackClient />
    </>
  );
}
