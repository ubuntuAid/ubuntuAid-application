import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { LawyerCard } from "@/components/providers/LawyerCard";
import { h1, lead, wide } from "@/components/ui/styles";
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
  const providers = await getProviders((await rootLocale()) as Locale);

  return (
    <div className={wide}>
      <h1 className={h1}>{t("title")}</h1>
      <p className={lead}>{t("intro")}</p>
      {providers.length === 0 ? (
        <p className="mt-8">{t("empty")}</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((p) => (
            <LawyerCard key={p.documentId} provider={p} />
          ))}
        </ul>
      )}
    </div>
  );
}
