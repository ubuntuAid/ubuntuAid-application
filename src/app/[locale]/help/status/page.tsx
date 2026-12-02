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
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="text-2xl font-bold">{status.title}</h1>
      <p className="mt-2">{status.intro}</p>
      <StatusForm t={status} />
    </div>
  );
}
