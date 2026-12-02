import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Badges } from "@/components/providers/Badges";
import { routing, type Locale } from "@/i18n/routing";
import { mediaProps } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { getProvider, getProviders, profileSections } from "@/lib/strapi";

type Props = PageProps<"/[locale]/providers/[slug]">;

export async function generateStaticParams() {
  const providers = await getProviders(routing.defaultLocale);
  // Cache Components needs at least one param; the placeholder is "not found".
  return providers.length
    ? providers.map((p) => ({ slug: p.slug }))
    : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, ...rest } = await params;
  const locale = rest.locale as Locale;
  const provider = await getProvider(locale, slug);
  if (!provider) return {};
  const t = await getTranslations({ locale, namespace: "providers" });
  return pageMetadata(
    locale,
    `/providers/${slug}`,
    provider.name,
    t(`type.${provider.type}`),
  );
}

export default async function ProviderProfile({ params }: Props) {
  const { locale, slug } = await params;
  const provider = await getProvider(locale as Locale, slug);
  if (!provider) notFound();
  const t = await getTranslations("providers");

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {provider.photo && (
        <Image
          {...mediaProps(provider.photo)}
          alt=""
          sizes="160px"
          className="mb-4 h-auto w-40 rounded-xl"
        />
      )}
      <h1 className="text-3xl font-bold">
        <bdi>{provider.name}</bdi>
      </h1>
      <p>{t(`type.${provider.type}`)}</p>
      <Badges provider={provider} />
      {provider.bio && (
        <p className="mt-4 whitespace-pre-line">{provider.bio}</p>
      )}
      {provider.practiceAreas?.length ? (
        <p className="mt-4">
          {provider.practiceAreas.map((a) => a.name).join(" · ")}
        </p>
      ) : null}
      {provider.locations?.length ? (
        <p>{provider.locations.map((l) => l.district).join(" · ")}</p>
      ) : null}
      {/* Demo records never get a clickable number. */}
      {provider.phone && !provider.isDemo && (
        <a
          href={`tel:${provider.phone}`}
          className="mt-4 inline-block rounded bg-brand-blue px-4 py-3 font-bold text-white"
        >
          {t("call")} <bdi dir="ltr">{provider.phone}</bdi>
        </a>
      )}
      {profileSections.map((section) =>
        provider[section]?.length ? (
          <section key={section} className="mt-8">
            <h2 className="text-xl font-bold">{t(`sections.${section}`)}</h2>
            <ul>
              {provider[section].map((entry) => (
                <li key={entry.id} className="border-b border-neutral-200 py-2">
                  <p className="font-bold">{entry.title}</p>
                  <p>
                    {[entry.organisation, entry.period]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}
    </article>
  );
}
