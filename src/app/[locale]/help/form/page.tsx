import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getMessages, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { HelpFlow } from "@/components/help/HelpFlow";
import { getPracticeAreas } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/help/form">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "helpStart" });
  return pageMetadata(locale, "/help/form", t("title"), t("intro"));
}

export default async function HelpForm() {
  const locale = (await rootLocale()) as Locale;
  const [areas, { help }] = await Promise.all([
    getPracticeAreas(locale),
    getMessages(),
  ]);
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      {areas.length ? (
        <HelpFlow locale={locale} areas={areas} t={help} />
      ) : (
        <p>{help.unavailable}</p>
      )}
    </div>
  );
}
