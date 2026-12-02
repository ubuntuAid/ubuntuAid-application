import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/help">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "helpStart" });
  return {
    ...pageMetadata(locale, "/help", t("title"), t("intro")),
  };
}

/** Step one: the language. Each choice opens the questions in that language. */
export default async function Help() {
  const t = await getTranslations("helpStart");
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-2">{t("intro")}</p>
      <h2 className="mt-6 font-bold">{t("choose")}</h2>
      <ul className="mt-3 grid gap-3">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href="/help/form"
              locale={locale}
              lang={locale}
              prefetch={false}
              className="block rounded border border-brand-blue px-4 py-4 text-center text-lg font-bold text-brand-blue"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <Link href="/help/status" className="text-brand-blue underline">
          {t("check")}
        </Link>
      </p>
    </div>
  );
}
