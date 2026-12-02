import { PageHeader } from "@/components/ui/PageHeader";
import { narrow } from "@/components/ui/styles";
import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { StatusForm } from "@/components/help/StatusForm";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/help/status">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "status" });
  return {
    ...pageMetadata(locale, "/help/status", t("title"), t("intro")),
  };
}

export default async function Status() {
  const { status } = await getMessages();
  return (
    <>
      <PageHeader title={status.title} intro={status.intro} />
      <div className={narrow}>
        <StatusForm t={status} />
      </div>
    </>
  );
}
