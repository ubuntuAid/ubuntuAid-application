import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { Directory, type Filters } from "@/components/providers/Directory";
import { Suspense } from "react";
import { wide } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getPracticeAreas, getProviders } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/our-lawyers">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "providers" });
  return pageMetadata(locale, "/our-lawyers", t("title"), t("intro"));
}

export default async function Providers({
  searchParams,
}: PageProps<"/[locale]/our-lawyers">) {
  const locale = (await rootLocale()) as Locale;
  const [t, providers, areas] = await Promise.all([
    getTranslations("providers"),
    getProviders(locale),
    getPracticeAreas(locale),
  ]);
  const data = { locale, providers, areas };

  return (
    <>
      <PageHeader wide title={t("title")} intro={t("intro")} />
      <div className={wide}>
        {/* The full list is prerendered; filters apply when the request arrives. */}
        <Suspense fallback={<Directory {...data} filters={{}} />}>
          <Filtered {...data} searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function Filtered({
  searchParams,
  ...data
}: Omit<Parameters<typeof Directory>[0], "filters"> & {
  searchParams: Promise<Filters>;
}) {
  return <Directory {...data} filters={await searchParams} />;
}
