import {
  BadgeCheck,
  Briefcase,
  FileText,
  HeartHandshake,
  House,
  IdCard,
  Plane,
  Scale,
  ShieldAlert,
  Users,
  Lock,
} from "lucide-react";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { CreditedPhoto } from "@/components/ui/CreditedPhoto";
import { ChannelsIllustration } from "@/components/home/ChannelsIllustration";
import { FindLawyer } from "@/components/home/FindLawyer";
import { HowItWorksIllustration } from "@/components/home/HowItWorksIllustration";
import { LawyerPlaces } from "@/components/home/LawyerPlaces";
import {
  card,
  container,
  h2,
  lead,
  primaryClass,
  secondaryClass,
  textLink,
} from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getPracticeAreas, getProviders } from "@/lib/strapi";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata(locale, "/", t("metaTitle"), t("intro"));
}

const section = `${container} py-12 sm:py-16`;
// By practice-area slug; anything new gets the document icon.
const topicIcons: Record<string, typeof FileText> = {
  detention: Scale,
  documentation: IdCard,
  employment: Briefcase,
  "family-children": Users,
  gbv: ShieldAlert,
  housing: House,
  "immigration-asylum": Plane,
};
const icon = "size-7 text-brand-green-dark";

export default async function Home() {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations("home");
  const [areas, providers] = await Promise.all([
    getPracticeAreas(locale),
    getProviders(locale),
  ]);
  const lawyers = providers
    .filter((p) => p.verificationStatus === "verified" && !p.isDemo)
    .slice(0, 3);

  const trust = [
    { key: "free", Icon: HeartHandshake },
    { key: "verified", Icon: BadgeCheck },
    { key: "private", Icon: Lock },
  ] as const;
  const ways = ["web", "sms", "call"] as const;

  return (
    <>
      {/* The first screen: hero and the three promises, filling it below the header. */}
      <div className="flex min-h-[calc(100svh-4rem-1px)] flex-col overflow-x-clip border-b border-neutral-200 bg-brand-blue/5">
        <section
          className={`${container} grid flex-1 content-center items-center gap-10 py-8 lg:grid-cols-2`}
        >
          <div className="text-center lg:text-start">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl 2xl:text-6xl">
              {t.rich("headline", {
                accent: (words) => (
                  <span className="text-brand-blue">{words}</span>
                ),
              })}
            </h1>
            <p className={lead}>{t("intro")}</p>
            <div className="mt-8 flex justify-center gap-3 lg:justify-start">
              <Link
                href="/help"
                className={`${primaryClass} flex-1 text-center sm:max-w-52`}
              >
                {t("getHelp")}
              </Link>
              <Link
                href="/offer-aid"
                className={`${secondaryClass} flex-1 text-center sm:max-w-52`}
              >
                {t("offerAid")}
              </Link>
            </div>
            <p className="mt-3 text-neutral-700">
              {t("asked")}{" "}
              <Link href="/help/status" className={textLink}>
                {t("checkRequest")}
              </Link>
            </p>
            <ul className="mt-2 flex flex-wrap justify-center gap-x-5 lg:justify-start">
              {routing.locales.map((l) => (
                <li key={l}>
                  <Link
                    href="/"
                    locale={l}
                    lang={l}
                    aria-current={l === locale ? "true" : undefined}
                    className={`inline-flex min-h-11 items-center ${l === locale ? "font-bold" : "text-brand-blue underline underline-offset-4"}`}
                  >
                    {localeNames[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* No consent from the people shown is on record. Settle this before publishing. */}
            <CreditedPhoto
              src="/photos/bambasi-george-levi.jpg"
              width={800}
              height={386}
              sizes="(max-width: 1023px) 100vw, 530px"
              alt={t("photoAlt")}
              credit="George Levi / Wikimedia Commons"
              licence={{
                name: "CC BY-SA 4.0",
                url: "https://creativecommons.org/licenses/by-sa/4.0/",
              }}
              className="rounded-xl mx-auto w-full max-w-[800px]"
            />
        </section>
        <div className={`${container} pb-8`}>
          <ul className="rounded-xl grid border border-neutral-200 bg-white shadow-sm max-md:divide-y md:grid-cols-3 md:divide-x divide-neutral-200">
            {trust.map(({ key, Icon }) => (
              <li key={key} className="flex gap-4 p-5">
                <span className="rounded-md flex size-12 shrink-0 items-center justify-center bg-brand-green-dark/10">
                  <Icon aria-hidden="true" className={icon} />
                </span>
                <div>
                  <h2 className="font-bold">{t(`trust.${key}.title`)}</h2>
                  <p className="mt-1 text-sm text-neutral-700">
                    {t(`trust.${key}.text`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className={`${container} pt-12 sm:pt-16`}>
        <h2 className={`text-center ${h2}`}>{t("how.title")}</h2>
        <HowItWorksIllustration />
      </section>

      <div className="border-y border-neutral-200 bg-brand-blue/5">
        <FindLawyer />
      </div>

      {areas.length > 0 && (
        <section className={section}>
          <h2 className={h2}>{t("topics.title")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => {
              const Icon = topicIcons[area.slug] ?? FileText;
              return (
                <li
                  key={area.documentId}
                  className={`topic-card bg-white hover:border-brand-green-dark ${card}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="topic-icon rounded-md flex size-12 shrink-0 items-center justify-center bg-brand-green-dark/10">
                      <Icon aria-hidden="true" className={icon} />
                    </span>
                    <h3 className="text-lg leading-snug font-bold">
                      {area.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-x-4">
                    <Link href={`/guides#${area.slug}`} className={textLink}>
                      {t("topics.guides")}
                      <span className="sr-only">: {area.name}</span>
                    </Link>
                    <Link
                      href={`/our-lawyers?area=${area.slug}`}
                      className={textLink}
                    >
                      {t("topics.lawyers")}
                      <span className="sr-only">: {area.name}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="border-y border-neutral-200 bg-brand-blue/5">
<section className={section}>
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          <h2 className={h2}>{t("lawyers.title")}</h2>
          <Link href="/our-lawyers" className={textLink}>
            {t("lawyers.all")}
          </Link>
        </div>
        <p className={lead}>
          {lawyers.length ? t("lawyers.checked") : t("lawyers.none")}
        </p>
        <LawyerPlaces lawyers={lawyers} />
      </section>
</div>

      <section
        className={`${section} grid items-center gap-12 lg:grid-cols-[620px_1fr]`}
      >
        <div className="lg:order-2">
          <h2 className={h2}>{t("ways.title")}</h2>
          <p className={lead}>{t("ways.intro")}</p>
          <ol className="mt-6">
            {ways.map((key, i) => (
              <li key={key} className="border-b border-neutral-200 py-5">
                <h3 className="flex flex-wrap items-center gap-3 text-lg font-bold">
                  {i + 1}. {t(`ways.${key}.title`)}
                  {key !== "web" && (
                    <span className="rounded-md bg-neutral-100 px-2 py-1 text-sm">
                      {t("ways.soon")}
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-neutral-700">{t(`ways.${key}.text`)}</p>
              </li>
            ))}
          </ol>
          <Link href="/help" className={`mt-6 min-w-56 ${primaryClass}`}>
            {t("getHelp")}
          </Link>
        </div>
        <ChannelsIllustration />
      </section>

      <div className="-mb-16 bg-brand-green-dark text-white">
        <section className={`${section} text-center`}>
          <p className="font-bold">{t("forLawyers.label")}</p>
          <h2 className={`mt-1 ${h2}`}>{t("forLawyers.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg">
            {t("forLawyers.text")}
          </p>
          <Link
            href="/offer-aid"
            className="rounded-md button-motion mt-6 inline-flex min-h-12 items-center bg-white px-8 py-3 font-bold text-brand-green-dark hover:bg-neutral-100 focus-visible:outline-white"
          >
            {t("offerAid")}
          </Link>
        </section>
      </div>
    </>
  );
}
