import type { Metadata } from "next";
import { ChevronLeft, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Avatar } from "@/components/providers/Avatar";
import { Badges } from "@/components/providers/Badges";
import { providerDetails } from "@/components/providers/details";
import {
  container,
  h1,
  primaryClass,
  textLink,
  wide,
} from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getProvider, getProviders, profileSections } from "@/lib/strapi";

type Props = PageProps<"/[locale]/our-lawyers/[slug]">;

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
    `/our-lawyers/${slug}`,
    provider.name,
    t(`type.${provider.type}`),
  );
}

// params is URL data: it is read inside <Suspense> so navigations stay instant.
// Unknown slugs get their HTTP 404 from proxy.ts, before streaming starts.
export default function ProviderPage({ params }: Props) {
  return (
    <article>
      <Suspense fallback={<ProfileSkeleton />}>
        <ProviderProfile params={params} />
      </Suspense>
    </article>
  );
}

function ProfileSkeleton() {
  return (
    <div aria-hidden="true" className={wide}>
      <div className="h-9 w-2/3 bg-neutral-200" />
      <div className="mt-3 h-5 w-1/3 bg-neutral-200" />
    </div>
  );
}

const heading = "border-s-4 border-brand-blue ps-3 text-2xl font-bold";
const block = "scroll-mt-4 border-b border-neutral-200 py-8";

async function ProviderProfile({ params }: Pick<Props, "params">) {
  const { locale, slug } = await params;
  const provider = await getProvider(locale as Locale, slug);
  if (!provider) notFound();
  const t = await getTranslations("providers");
  const { languages, places } = providerDetails(provider, locale as Locale);
  const resume = profileSections.filter(
    (section) => provider[section]?.length,
  );
  const tabs = [
    "about",
    ...(places.length ? ["locations"] : []),
    ...(resume.length ? ["resume"] : []),
  ] as ("about" | "locations" | "resume")[];

  return (
    <>
      <div className="border-b border-neutral-200 bg-brand-blue/5">
        <div className={`${container} py-6 sm:py-10`}>
          <Link href="/our-lawyers" className={textLink}>
            <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
            {t("title")}
          </Link>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
            <Avatar provider={provider} className="size-36" />
            <div>
              <h1 className={h1}>
                <bdi>{provider.name}</bdi>
              </h1>
              <p className="mt-1 text-lg">{t(`type.${provider.type}`)}</p>
              {places[0] && (
                <p className="mt-1 flex items-center gap-2 text-neutral-700">
                  <MapPin aria-hidden="true" className="size-4 shrink-0" />
                  <bdi>
                    {places[0].district}, {places[0].country}
                  </bdi>
                </p>
              )}
              <Badges provider={provider} />
              {/* Demo records never get a clickable number. */}
              {provider.phone && !provider.isDemo && (
                <a
                  href={`tel:${provider.phone}`}
                  className={`mt-4 ${primaryClass}`}
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {t("call")} <bdi dir="ltr">{provider.phone}</bdi>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={container}>
        <nav aria-label={t("onPage")} className="border-b border-neutral-200">
          <ul className="flex flex-wrap gap-x-8">
            {tabs.map((tab) => (
              <li key={tab}>
                <a
                  href={`#${tab}`}
                  className="flex min-h-12 items-center font-bold hover:text-brand-blue"
                >
                  {t(tab)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-x-10 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0">
            <section id="about" className={block}>
              <h2 className={heading}>{t("about")}</h2>
              {provider.bio && (
                <p dir="auto" className="mt-4 whitespace-pre-line">
                  {provider.bio}
                </p>
              )}
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {provider.practiceAreas?.length ? (
                  <div>
                    <dt className="font-bold">{t("areas")}</dt>
                    {provider.practiceAreas.map((area) => (
                      <dd key={area.documentId}>{area.name}</dd>
                    ))}
                  </div>
                ) : null}
                {languages.length > 0 && (
                  <div>
                    <dt className="font-bold">{t("languages")}</dt>
                    {languages.map((name) => (
                      <dd key={name}>{name}</dd>
                    ))}
                  </div>
                )}
              </dl>
            </section>

            {places.length > 0 && (
              <section id="locations" className={block}>
                <h2 className={heading}>{t("locations")}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {places.map((place) => (
                    <li
                      key={place.id}
                      className="flex items-center gap-3 border border-neutral-200 p-4"
                    >
                      <MapPin
                        aria-hidden="true"
                        className="size-5 shrink-0 text-brand-green-dark"
                      />
                      <bdi>
                        {place.district}, {place.country}
                      </bdi>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {resume.length > 0 && (
              <section id="resume" className="scroll-mt-4 py-8">
                <h2 className={heading}>{t("resume")}</h2>
                <div className="mt-4 grid items-start gap-8 sm:grid-cols-2">
                  {resume.map((section) => (
                    <div key={section}>
                      <h3 className="text-lg font-bold">
                        {t(`sections.${section}`)}
                      </h3>
                      <ul>
                        {provider[section]!.map((entry) => (
                          <li
                            key={entry.id}
                            className="border-b border-neutral-200 py-3"
                          >
                            <p className="font-bold">{entry.title}</p>
                            {entry.organisation && (
                              <p>{entry.organisation}</p>
                            )}
                            {entry.period && (
                              <p className="text-sm text-neutral-700">
                                {entry.period}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Requests go to the team, who choose the lawyer (see CLAUDE.md). */}
          <aside className="mt-8 self-start border border-t-4 border-neutral-200 border-t-brand-blue p-5 lg:sticky lg:top-4">
            <h2 className="text-xl font-bold">{t("helpTitle")}</h2>
            <p className="mt-2">{t("helpText")}</p>
            <Link href="/help" className={`mt-4 w-full ${primaryClass}`}>
              {t("helpButton")}
            </Link>
          </aside>
        </div>
      </div>
    </>
  );
}
