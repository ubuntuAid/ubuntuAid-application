import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "sw", "ar"],
  defaultLocale: "en",
  // Remember the chosen language between visits.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  sw: "Kiswahili",
  ar: "العربية",
};

export const direction = (locale: string) => (locale === "ar" ? "rtl" : "ltr");
