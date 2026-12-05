import { PageHeader } from "@/components/ui/PageHeader";
import { wide } from "@/components/ui/styles";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getMessages, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { OfferForm } from "@/components/offer/OfferForm";
import { PROVIDER_LANGUAGES } from "@/lib/form";
import { getPracticeAreas } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/offer-aid">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "offer" });
  return {
    ...pageMetadata(locale, "/offer-aid", t("title"), t("intro")),
  };
}

export default async function OfferAid() {
  const locale = (await rootLocale()) as Locale;
  const [areas, { offer }] = await Promise.all([
    getPracticeAreas(locale),
    getMessages(),
  ]);
  const names = new Intl.DisplayNames([locale], { type: "language" });
  const languages = PROVIDER_LANGUAGES.map((code) => ({
    code,
    name: names.of(code) ?? code,
  }));
  return (
    <>
      <PageHeader title={offer.title} intro={offer.intro} wide />
      <div className={wide}>
        {areas.length ? (
          <OfferForm
            locale={locale}
            areas={areas}
            languages={languages}
            t={offer}
          />
        ) : (
          <p className="mt-4">{offer.unavailable}</p>
        )}
      </div>
    </>
  );
}
