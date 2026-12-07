import type { Locale } from "@/i18n/routing";
import type { Provider } from "@/lib/strapi";

/** Language and country codes written out in the page language. */
export function providerDetails(provider: Provider, locale: Locale) {
  const language = new Intl.DisplayNames([locale], { type: "language" });
  const region = new Intl.DisplayNames([locale], { type: "region" });
  return {
    languages: (provider.languages ?? []).map(
      (code) => language.of(code) ?? code,
    ),
    places: (provider.locations ?? []).map(({ id, district, country }) => ({
      id,
      district,
      country: /^[A-Z]{2}$/.test(country)
        ? (region.of(country) ?? country)
        : country,
    })),
  };
}
