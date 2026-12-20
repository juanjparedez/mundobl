import { notFound } from 'next/navigation';
import { requireAuth } from '@/lib/auth-helpers';
import { getRecommendationList } from '@/lib/database';
import { RecommendationPage } from '@/components/community/RecommendationPage/RecommendationPage';
import { pageMetadata } from '@/lib/content-metadata';
export const dynamic = 'force-dynamic';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const list = id.startsWith('mundobl-')
    ? await getRecommendationList(id)
    : null;
  if (!list || !('editorial' in list) || !list.editorial)
    return { robots: { index: false, follow: true } };
  return pageMetadata({
    title: list.title,
    description: list.description,
    path: `/comunidad/listas/${id}`,
  });
}
export default async function ListPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id)) notFound();
  const auth = await requireAuth();
  const list = await getRecommendationList(
    id,
    auth.authorized ? auth.userId : undefined
  );
  if (!list) notFound();
  return (
    <RecommendationPage
      key={`${id}-${list.revision}-${list.updatedAt}`}
      initial={list}
    />
  );
}
