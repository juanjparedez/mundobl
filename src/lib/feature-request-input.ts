import { r2KeyFromUrl } from './r2';

/** Topes del formulario de /feedback (FeedbackClient). */
export const MAX_FEATURE_REQUEST_TITLE = 200;
export const MAX_FEATURE_REQUEST_DESCRIPTION = 1000;
export const MAX_FEATURE_REQUEST_IMAGES = 10;
export const FEATURE_REQUEST_TYPES = ['bug', 'feature', 'idea'] as const;

export interface FeatureRequestInput {
  title: string;
  description: string | null;
  type: (typeof FEATURE_REQUEST_TYPES)[number];
}

/** Titulo/descripcion/tipo validados, o null si algo no vale. */
export function parseFeatureRequestInput(
  raw: Record<string, unknown>
): FeatureRequestInput | null {
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const description =
    typeof raw.description === 'string' ? raw.description.trim() : '';
  const type = FEATURE_REQUEST_TYPES.find((value) => value === raw.type);
  if (!title || title.length > MAX_FEATURE_REQUEST_TITLE || !type) return null;
  if (description.length > MAX_FEATURE_REQUEST_DESCRIPTION) return null;
  return { title, description: description || null, type };
}

/**
 * Las imagenes de una solicitud solo pueden ser las que el mismo usuario subio
 * por /api/feedback/upload (R2, `feedback/<userId>/`). Una URL externa
 * cualquiera serviria para rastrear la IP de quien abre /feedback.
 */
export function parseFeatureRequestImages(
  raw: unknown,
  userId: string
): string[] | null {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw) || raw.length > MAX_FEATURE_REQUEST_IMAGES)
    return null;
  const prefix = `feedback/${userId}/`;
  for (const url of raw) {
    if (typeof url !== 'string') return null;
    const key = r2KeyFromUrl(url);
    if (!key || !key.startsWith(prefix) || key.includes('..')) return null;
  }
  return raw as string[];
}
