import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata(locale, "/", t("metaTitle"), t("intro"));
}

export default async function Home() {
  const t = await getTranslations("home");
  return (
    <>
      <section className="bg-brand-blue text-white">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h1 className="text-3xl font-black sm:text-5xl">{t("title")}</h1>
          <p className="mt-4 max-w-2xl text-lg">{t("intro")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/help"
              className="rounded bg-white px-5 py-3 font-bold text-brand-blue"
            >
              {t("getHelp")}
            </Link>
            <Link
              href="/providers"
              className="rounded border border-white px-5 py-3 font-bold"
            >
              {t("findProvider")}
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h2 className="text-2xl font-bold">{t("ubuntuTitle")}</h2>
        <p className="mt-3">{t("ubuntu")}</p>
      </section>
    </>
  );
}
