import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { narrow } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return {
    ...pageMetadata(locale, "/privacy", t("title"), t("pending")),
    robots: { index: false },
  };
}

/** Placeholder until a lawyer has written and reviewed the text. */
export default async function Privacy() {
  const t = await getTranslations("privacy");
  return (
    <>
      <PageHeader title={t("title")} intro={t("pending")} />
      <div className={narrow}></div>
    </>
  );
}
