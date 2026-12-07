import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing, type Locale } from "./i18n/routing";
import { missingProvider } from "./lib/missing-page";
import { SESSION_COOKIE } from "./lib/session";

const handleLocale = createMiddleware(routing);

const providerPath = new RegExp(
  `^/(${routing.locales.join("|")})/our-lawyers/([^/]+)/?$`,
);

/**
 * A streamed page has already sent `200` when it calls notFound(), so a missing
 * provider has to be detected here. Fetches the slug only. If the backend cannot
 * be reached, let the page render (it may still be cached).
 */
async function isMissingProvider(slug: string) {
  const base = process.env.STRAPI_URL;
  if (!base) return true;
  const token = process.env.STRAPI_API_TOKEN;
  let name: string;
  try {
    name = decodeURIComponent(slug);
  } catch {
    return true; // malformed percent-encoding: no such provider
  }
  try {
    const query = new URLSearchParams({
      "filters[slug][$eq]": name,
      "fields[0]": "slug",
      "pagination[pageSize]": "1",
    });
    const response = await fetch(`${base}/api/providers?${query}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return false;
    const body = (await response.json()) as { data: unknown[] };
    return body.data.length === 0;
  } catch {
    return false;
  }
}

const dashboardPath = new RegExp(
  `^/(${routing.locales.join("|")})/dashboard(/|$)`,
);

export default async function proxy(request: NextRequest) {
  // A first, cheap check. The dashboard itself asks Strapi who this is.
  const dashboard = dashboardPath.exec(request.nextUrl.pathname);
  if (dashboard && !request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL(`/${dashboard[1]}/login`, request.url));
  }
  const [, locale, slug] = providerPath.exec(request.nextUrl.pathname) ?? [];
  if (slug && (await isMissingProvider(slug))) {
    return missingProvider(locale as Locale);
  }
  return handleLocale(request);
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
