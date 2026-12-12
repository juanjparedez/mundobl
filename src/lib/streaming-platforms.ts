/**
 * Guia de /plataformas: tipos, validacion de lo que llega del admin y
 * lectura de las filas de StreamingPlatform. Puro (sin Prisma) para usarse
 * en server, cliente y tests. Procedimiento editorial:
 * docs/plataformas-fuentes.md.
 */

export const PLATFORM_CURRENCIES = ['USD', 'ARS'] as const;
export const PLATFORM_PERIODS = [1, 3, 6, 12] as const;
export const PRICING_STATUSES = ['observed', 'consult'] as const;
/** Descripciones traducidas en platformGuide.* (10 idiomas). */
export const PLATFORM_DESCRIPTION_KEYS = [
  'gaga',
  'viki',
  'iqiyi',
  'wetv',
  'youtube',
  'heavenly',
  'netflix',
  'bilibili',
  'crunchyroll',
] as const;

export type PlatformCurrency = (typeof PLATFORM_CURRENCIES)[number];
export type PlatformPeriod = (typeof PLATFORM_PERIODS)[number];
export type PricingStatus = (typeof PRICING_STATUSES)[number];
export type PlatformDescriptionKey = (typeof PLATFORM_DESCRIPTION_KEYS)[number];

export interface PlatformPlan {
  name: string;
  amount: number;
  currency: PlatformCurrency;
  months: PlatformPeriod;
}

/** Lo que ve /plataformas. */
export interface StreamingPlatformInfo {
  id: number;
  slug: string;
  name: string;
  descriptionKey: PlatformDescriptionKey | null;
  description: string | null;
  sourceUrl: string;
  reviewedOn: string;
  country: 'AR' | null;
  pricingStatus: PricingStatus;
  plans: PlatformPlan[];
}

/** Lo que edita /admin/plataformas. */
export interface StreamingPlatformAdmin extends StreamingPlatformInfo {
  sortOrder: number;
  active: boolean;
}

export interface StreamingPlatformRow {
  id: number;
  slug: string;
  name: string;
  descriptionKey: string | null;
  description: string | null;
  sourceUrl: string;
  reviewedOn: string;
  countryCode: string | null;
  pricingStatus: string;
  plans: string;
  sortOrder: number;
  active: boolean;
}

/** Datos validados para crear o actualizar una fila. */
export interface StreamingPlatformInput {
  slug: string;
  name: string;
  descriptionKey: PlatformDescriptionKey | null;
  description: string | null;
  sourceUrl: string;
  reviewedOn: string;
  countryCode: 'AR' | null;
  pricingStatus: PricingStatus;
  plans: string;
  sortOrder: number;
  active: boolean;
}

export type PlatformInputError =
  | 'name'
  | 'slug'
  | 'sourceUrl'
  | 'reviewedOn'
  | 'country'
  | 'descriptionKey'
  | 'pricingStatus'
  | 'plans';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function isOneOf<T extends string | number>(
  list: readonly T[],
  value: unknown
): value is T {
  return list.some((item) => item === value);
}

function parsePlan(value: unknown): PlatformPlan | null {
  if (typeof value !== 'object' || value === null) return null;
  const plan = value as Record<string, unknown>;
  const name = typeof plan.name === 'string' ? plan.name.trim() : '';
  const amount = Number(plan.amount);
  const months = Number(plan.months);
  if (
    !name ||
    name.length > 60 ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !isOneOf(PLATFORM_CURRENCIES, plan.currency) ||
    !isOneOf(PLATFORM_PERIODS, months)
  )
    return null;
  return { name, amount, currency: plan.currency, months };
}

/** Planes guardados como JSON. Una fila corrupta se muestra sin planes. */
export function parsePlans(json: string): PlatformPlan[] {
  try {
    const value: unknown = JSON.parse(json);
    if (!Array.isArray(value)) return [];
    return value.flatMap((item) => {
      const plan = parsePlan(item);
      return plan ? [plan] : [];
    });
  } catch {
    return [];
  }
}

export function toPlatformInfo(
  row: StreamingPlatformRow
): StreamingPlatformInfo {
  const plans = parsePlans(row.plans);
  const observed = row.pricingStatus === 'observed' && plans.length > 0;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    descriptionKey: isOneOf(PLATFORM_DESCRIPTION_KEYS, row.descriptionKey)
      ? row.descriptionKey
      : null,
    description: row.description,
    sourceUrl: row.sourceUrl,
    reviewedOn: row.reviewedOn,
    country: row.countryCode === 'AR' ? 'AR' : null,
    pricingStatus: observed ? 'observed' : 'consult',
    plans: observed ? plans : [],
  };
}

export function toPlatformAdmin(
  row: StreamingPlatformRow
): StreamingPlatformAdmin {
  return {
    ...toPlatformInfo(row),
    pricingStatus: isOneOf(PRICING_STATUSES, row.pricingStatus)
      ? row.pricingStatus
      : 'consult',
    plans: parsePlans(row.plans),
    sortOrder: row.sortOrder,
    active: row.active,
  };
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Valida el cuerpo del admin. "observed" exige al menos un plan: un precio
 * que no se pudo confirmar va como "consult", nunca como importe inventado.
 */
export function parsePlatformInput(
  body: unknown
):
  | { ok: true; data: StreamingPlatformInput }
  | { ok: false; error: PlatformInputError } {
  const input = (typeof body === 'object' && body ? body : {}) as Record<
    string,
    unknown
  >;
  const text = (key: string) =>
    typeof input[key] === 'string' ? (input[key] as string).trim() : '';
  const name = text('name');
  const slug = text('slug').toLowerCase();
  const sourceUrl = text('sourceUrl');
  const reviewedOn = text('reviewedOn');
  const country = input.countryCode ?? null;
  if (!name || name.length > 80) return { ok: false, error: 'name' };
  if (!SLUG.test(slug) || slug.length > 60) return { ok: false, error: 'slug' };
  if (!isHttpsUrl(sourceUrl)) return { ok: false, error: 'sourceUrl' };
  if (!DATE.test(reviewedOn) || Number.isNaN(Date.parse(reviewedOn)))
    return { ok: false, error: 'reviewedOn' };
  if (country !== null && country !== 'AR')
    return { ok: false, error: 'country' };
  const descriptionKey = input.descriptionKey ?? null;
  if (
    descriptionKey !== null &&
    !isOneOf(PLATFORM_DESCRIPTION_KEYS, descriptionKey)
  )
    return { ok: false, error: 'descriptionKey' };
  if (!isOneOf(PRICING_STATUSES, input.pricingStatus))
    return { ok: false, error: 'pricingStatus' };
  const rawPlans = Array.isArray(input.plans) ? input.plans : [];
  const plans = rawPlans.map(parsePlan);
  if (plans.some((plan) => plan === null) || plans.length > 12)
    return { ok: false, error: 'plans' };
  if (input.pricingStatus === 'observed' && plans.length === 0)
    return { ok: false, error: 'plans' };
  const sortOrder = Number(input.sortOrder ?? 0);
  return {
    ok: true,
    data: {
      slug,
      name,
      descriptionKey,
      description: text('description') || null,
      sourceUrl,
      reviewedOn,
      countryCode: country,
      pricingStatus: input.pricingStatus,
      plans: JSON.stringify(input.pricingStatus === 'observed' ? plans : []),
      sortOrder: Number.isInteger(sortOrder) ? sortOrder : 0,
      active: input.active !== false,
    },
  };
}
