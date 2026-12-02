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
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t("about.title")}</h1>
      <p className="mt-4 text-lg">{t("about.why")}</p>
      <h2 className="mt-8 text-2xl font-bold">{t("home.ubuntuTitle")}</h2>
      <p className="mt-3">{t("home.ubuntu")}</p>
    </div>
  );
}
