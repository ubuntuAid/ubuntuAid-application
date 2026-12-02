import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { routing, type Locale } from "@/i18n/routing";

export type Media = { url: string; width: number; height: number };
export type PracticeArea = { documentId: string; name: string; slug: string };
export type ProfileEntry = {
  id: number;
  title: string;
  organisation?: string | null;
  period?: string | null;
};

export const profileSections = [
  "experience",
  "education",
  "publications",
  "honours",
  "associations",
  "engagements",
] as const;

export type Provider = {
  documentId: string;
  name: string;
  slug: string;
  type: "lawyer" | "paralegal" | "organisation";
  bio?: string | null;
  photo?: Media | null;
  practiceAreas?: PracticeArea[];
  languages?: string[] | null;
  locations?: { id: number; district: string; country: string }[];
  phone?: string | null;
  acceptsProBono: boolean;
  verificationStatus: "pending" | "verified" | "rejected" | "suspended";
  isDemo: boolean;
} & Partial<Record<(typeof profileSections)[number], ProfileEntry[]>>;

type Page<T> = { data: T[]; meta: { pagination: { pageCount: number } } };

/** Every page of a collection. Returns [] when no backend is configured. */
async function fetchAll<T>(
  path: string,
  query: Record<string, string>,
): Promise<T[]> {
  const base = process.env.STRAPI_URL;
  if (!base) return [];

  const token = process.env.STRAPI_API_TOKEN;
  const items: T[] = [];
  for (let page = 1, pageCount = 1; page <= pageCount; page++) {
    const params = new URLSearchParams({
      ...query,
      "pagination[page]": String(page),
      "pagination[pageSize]": "100",
    });
    const response = await fetch(`${base}/api/${path}?${params}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    // Status only: response bodies could contain personal data.
    if (!response.ok) throw new Error(`Strapi ${path}: ${response.status}`);
    const body = (await response.json()) as Page<T>;
    items.push(...body.data);
    pageCount = body.meta.pagination.pageCount;
  }
  return items;
}

/**
 * Strapi only returns entries that exist in the requested locale, so start from
 * the default locale and overlay whatever has been translated.
 */
async function fetchLocalised<T extends { documentId: string }>(
  path: string,
  locale: Locale,
  query: Record<string, string>,
): Promise<T[]> {
  const base = await fetchAll<T>(path, {
    ...query,
    locale: routing.defaultLocale,
  });
  if (locale === routing.defaultLocale) return base;

  const translated = new Map(
    (await fetchAll<T>(path, { ...query, locale })).map((item) => [
      item.documentId,
      item,
    ]),
  );
  return base.map((item) => translated.get(item.documentId) ?? item);
}

export async function getPracticeAreas(
  locale: Locale,
): Promise<PracticeArea[]> {
  "use cache";
  cacheTag("practice-area");
  cacheLife("hours");
  const areas = await fetchLocalised<PracticeArea>("practice-areas", locale, {
    sort: "name:asc",
  });
  return areas.map(({ documentId, name, slug }) => ({ documentId, name, slug }));
}

export type Guide = {
  documentId: string;
  title: string;
  slug: string;
  summary?: string | null;
  practiceArea?: PracticeArea | null;
};

export async function getGuides(locale: Locale): Promise<Guide[]> {
  "use cache";
  cacheTag("legal-guide", "practice-area");
  cacheLife("hours");
  return fetchLocalised<Guide>("legal-guides", locale, {
    "fields[0]": "title",
    "fields[1]": "slug",
    "fields[2]": "summary",
    "populate[0]": "practiceArea",
    sort: "title:asc",
  });
}

const providerPopulate: Record<string, string> = Object.fromEntries(
  ["photo", "practiceAreas", "locations", ...profileSections].map(
    (field, i) => [`populate[${i}]`, field],
  ),
);

export async function getProviders(locale: Locale): Promise<Provider[]> {
  "use cache";
  cacheTag("provider", "practice-area");
  cacheLife("hours");
  const [providers, areas] = await Promise.all([
    fetchLocalised<Provider>("providers", locale, {
      ...providerPopulate,
      sort: "name:asc",
    }),
    // A provider's populated relations come in the provider's own locale, so
    // take the area names from the requested one (English where untranslated).
    fetchLocalised<PracticeArea>("practice-areas", locale, {}),
  ]);
  const byId = new Map(areas.map((area) => [area.documentId, area]));
  return providers.map((provider) => ({
    ...provider,
    practiceAreas: provider.practiceAreas?.map(
      (area) => byId.get(area.documentId) ?? area,
    ),
  }));
}

export async function getProvider(
  locale: Locale,
  slug: string,
): Promise<Provider | undefined> {
  return (await getProviders(locale)).find((p) => p.slug === slug);
}
