import { PageHeader } from "@/components/ui/PageHeader";
import { narrow, textLink } from "@/components/ui/styles";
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
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className={narrow}>
        <h2 className="mt-6 font-bold">{t("choose")}</h2>
        <ul className="mt-3 grid gap-3">
          {routing.locales.map((locale) => (
            <li key={locale}>
              <Link
                href="/help/form"
                locale={locale}
                lang={locale}
                prefetch={false}
                className="rounded-md flex min-h-14 items-center justify-center border border-neutral-300 px-4 text-lg font-bold text-brand-blue hover:border-brand-blue"
              >
                {localeNames[locale]}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/help/status" className={textLink}>
            {t("check")}
          </Link>
        </p>
      </div>
    </>
  );
}
