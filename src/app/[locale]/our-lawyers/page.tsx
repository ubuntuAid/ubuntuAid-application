import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { LawyerRow } from "@/components/providers/LawyerRow";
import { wide } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getProviders } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/our-lawyers">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "providers" });
  return pageMetadata(locale, "/our-lawyers", t("title"), t("intro"));
}

export default async function Providers() {
  const t = await getTranslations("providers");
  const locale = (await rootLocale()) as Locale;
  const providers = await getProviders(locale);

  return (
    <>
      <PageHeader wide title={t("title")} intro={t("intro")} />
      <div className={wide}>
        {providers.length === 0 ? (
          <p className="mt-8">{t("empty")}</p>
        ) : (
          <div>
            <p className="font-bold">
              {t("count", { count: providers.length })}
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {providers.map((p) => (
                <LawyerRow key={p.documentId} provider={p} locale={locale} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
