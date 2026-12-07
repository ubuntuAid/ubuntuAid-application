import { direction, type Locale } from "@/i18n/routing";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import sw from "@/messages/sw.json";

const messages = { en, fr, sw, ar };

/**
 * A small localised 404 document for proxy.ts, which cannot render React pages.
 * The text comes from our own message files, so it needs no escaping.
 */
export function missingProvider(locale: Locale) {
  const { notFound, providers } = messages[locale];
  return new Response(
    `<!doctype html><html lang="${locale}" dir="${direction(locale)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${notFound.title}</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:0 auto;padding:2rem 1rem"><h1>${notFound.title}</h1><p><a href="/${locale}/our-lawyers">${providers.title}</a></p></body></html>`,
    { status: 404, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
