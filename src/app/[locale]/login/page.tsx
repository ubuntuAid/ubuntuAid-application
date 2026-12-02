import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getMessages, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { LoginForm } from "@/components/auth/LoginForm";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/login">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "login" });
  return {
    ...pageMetadata(locale, "/login", t("title"), t("intro")),
    robots: { index: false },
  };
}

export default async function Login() {
  const locale = (await rootLocale()) as Locale;
  const { login } = await getMessages();
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="text-2xl font-bold">{login.title}</h1>
      <p className="mt-2">{login.intro}</p>
      <LoginForm locale={locale} t={login} />
    </div>
  );
}
