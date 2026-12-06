import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { card, textLink, wide } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getGuides, getPracticeAreas } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/guides">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "guides" });
  return pageMetadata(locale, "/guides", t("title"), t("intro"));
}

/** Published (reviewed) guides only: Strapi never returns drafts here. */
export default async function Guides() {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations("guides");
  const [areas, guides] = await Promise.all([
    getPracticeAreas(locale),
    getGuides(locale),
  ]);

  return (
    <>
      <PageHeader wide title={t("title")} intro={t("intro")} />
      <div className={wide}>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {areas.map((area) => {
            const mine = guides.filter(
              (g) => g.practiceArea?.documentId === area.documentId,
            );
            return (
              <section
                key={area.documentId}
                id={area.slug}
                className={`scroll-mt-4 target:border-brand-blue ${card}`}
              >
                <h2 className="text-xl font-bold">{area.name}</h2>
                {mine.length ? (
                  <ul>
                    {mine.map((guide) => (
                      <li key={guide.documentId} className="mt-3">
                        <h3 className="font-bold">{guide.title}</h3>
                        {guide.summary && <p>{guide.summary}</p>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-neutral-700">{t("none")}</p>
                )}
              </section>
            );
          })}
        </div>
        <p className="mt-8">
          <Link href="/help" className={textLink}>
            {t("getHelp")}
          </Link>
        </p>
      </div>
    </>
  );
}
