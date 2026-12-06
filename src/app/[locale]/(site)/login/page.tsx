import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getMessages, getTranslations } from "next-intl/server";
import { LoginForm } from "@/components/auth/LoginForm";
import { narrow, textLink } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/login">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "login" });
  return {
    ...pageMetadata(locale, "/login", t("title"), t("needHelp")),
    robots: { index: false },
  };
}

export default async function Login() {
  const locale = (await rootLocale()) as Locale;
  const { login } = await getMessages();
  return (
    <>
      <PageHeader title={login.title} />
      <div className={narrow}>
        <LoginForm locale={locale} t={login} />
        <p className="mt-2">
          <Link href="/forgot-password" className={textLink}>
            {login.forgot}
          </Link>
        </p>
        <p className="mt-6 border-t border-neutral-200 pt-4">
          {login.needHelp}{" "}
          <Link href="/help" className={textLink}>
            {login.getHelp}
          </Link>
        </p>
      </div>
    </>
  );
}
