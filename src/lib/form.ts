import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";

export const text = (data: FormData, name: string) =>
  String(data.get(name) ?? "").trim();

export const formLocale = (data: FormData): Locale => {
  const value = text(data, "locale");
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
};

/** International form, allowing spaces and dashes. Null if it is not one. */
export const normalisePhone = (value: string) => {
  const phone = value.replace(/[\s()-]/g, "");
  return /^\+[1-9]\d{6,14}$/.test(phone) ? phone : null;
};

/** A field people cannot see. Only bots fill it in. */
export const HONEYPOT = "website";
export const isBot = (data: FormData) => text(data, HONEYPOT) !== "";

export const PROVIDER_LANGUAGES = [
  "en",
  "fr",
  "sw",
  "ar",
  "so",
  "am",
  "ti",
  "rw",
  "rn",
  "lg",
  "ln",
] as const;
