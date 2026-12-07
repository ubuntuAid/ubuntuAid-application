import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getMessages, getTranslations } from "next-intl/server";
import { ForgotForm } from "@/components/auth/ForgotForm";
import { narrow } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/forgot-password">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "forgot" });
  return {
    ...pageMetadata(locale, "/forgot-password", t("title"), t("intro")),
    robots: { index: false },
  };
}

export default async function ForgotPassword() {
  const locale = (await rootLocale()) as Locale;
  const { forgot } = await getMessages();
  return (
    <>
      <PageHeader title={forgot.title} intro={forgot.intro} />
      <div className={narrow}>
        <ForgotForm locale={locale} t={forgot} />
      </div>
    </>
  );
}
