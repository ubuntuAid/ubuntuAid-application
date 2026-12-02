import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { Badges } from "@/components/providers/Badges";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getProviders } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/providers">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "providers" });
  return pageMetadata(locale, "/providers", t("title"), t("intro"));
}

export default async function Providers() {
  const t = await getTranslations("providers");
  const providers = await getProviders((await rootLocale()) as Locale);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="mt-2">{t("intro")}</p>
      {providers.length === 0 ? (
        <p className="mt-6">{t("empty")}</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {providers.map((p) => (
            <li
              key={p.documentId}
              className="rounded-xl border border-neutral-300 p-4"
            >
              <h2 className="text-xl font-bold text-brand-blue">
                <Link href={`/providers/${p.slug}`} className="underline">
                  <bdi>{p.name}</bdi>
                </Link>
              </h2>
              <p>{t(`type.${p.type}`)}</p>
              {p.practiceAreas?.length ? (
                <p>{p.practiceAreas.map((a) => a.name).join(" · ")}</p>
              ) : null}
              {p.locations?.length ? (
                <p>{p.locations.map((l) => l.district).join(" · ")}</p>
              ) : null}
              <Badges provider={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
