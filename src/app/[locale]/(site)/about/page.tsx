import { PageHeader } from "@/components/ui/PageHeader";
import { h2, narrow } from "@/components/ui/styles";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata(locale, "/about", t("title"), t("why"));
}

export default async function About() {
  const t = await getTranslations();
  return (
    <>
      <PageHeader title={t("about.title")} intro={t("about.why")} />
      <div className={narrow}>
        <h2 className={`mt-10 ${h2}`}>{t("about.ubuntuTitle")}</h2>
        <p className="mt-3">{t("about.ubuntu")}</p>
      </div>
    </>
  );
}
