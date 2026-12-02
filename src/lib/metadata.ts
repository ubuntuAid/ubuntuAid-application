import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function pageMetadata(
  locale: Locale,
  href: string,
  title: string,
  description: string,
): Metadata {
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title,
    description,
    alternates: {
      canonical: getPathname({ locale, href }),
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, getPathname({ locale: l, href })]),
      ),
    },
  };
}
