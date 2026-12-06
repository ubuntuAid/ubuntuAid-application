import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { Dashboard } from "@/components/dashboard/Dashboard";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/dashboard">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "dashboard" });
  return {
    ...pageMetadata(locale, "/dashboard", t("title"), t("intro")),
    robots: { index: false },
  };
}

export default async function DashboardPage({
  searchParams,
}: PageProps<"/[locale]/dashboard">) {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations("dashboard");
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
      <Suspense fallback={<p>{t("loading")}</p>}>
        <Dashboard locale={locale} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
