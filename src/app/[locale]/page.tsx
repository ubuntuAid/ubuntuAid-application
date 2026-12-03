import {
  BadgeCheck,
  Briefcase,
  FileText,
  Globe,
  HandHelping,
  HeartHandshake,
  House,
  IdCard,
  Plane,
  Scale,
  ShieldAlert,
  Users,
  Lock,
  MessageSquareText,
  Phone,
  Smartphone,
  UserCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { ChatExample } from "@/components/home/ChatExample";
import { LawyerCard } from "@/components/providers/LawyerCard";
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
import type { Locale } from "@/i18n/routing";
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

  const steps = [
    { key: "tell", Icon: MessageSquareText },
    { key: "match", Icon: UserCheck },
    { key: "help", Icon: HandHelping },
  ] as const;
  const trust = [
    { key: "free", Icon: HeartHandshake },
    { key: "verified", Icon: BadgeCheck },
    { key: "private", Icon: Lock },
  ] as const;
  const ways = [
    { key: "web", Icon: Globe, href: "/help" },
    { key: "sms", Icon: Smartphone, href: null },
    { key: "call", Icon: Phone, href: null },
  ] as const;

  return (
    <>
      <div className="border-b border-neutral-200 bg-brand-blue/5">
        <section
          className={`${container} grid items-center gap-10 py-10 sm:py-16`}
        >
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t.rich("headline", {
                accent: (words) => (
                  <span className="text-brand-blue">{words}</span>
                ),
              })}
            </h1>
            <p className={lead}>{t("intro")}</p>
            <div className="mt-8 flex justify-center gap-3">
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
          </div>
        </section>
      </div>

      <section className={section}>
        <ul className="grid gap-4 sm:grid-cols-3">
          {trust.map(({ key, Icon }) => (
            <li key={key} className={card}>
              <Icon aria-hidden="true" className={icon} />
              <h2 className="mt-3 text-lg font-bold">
                {t(`trust.${key}.title`)}
              </h2>
              <p className="mt-1 text-neutral-700">{t(`trust.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-y border-neutral-200 bg-brand-blue/5">
        <section className={section}>
          <h2 className={`text-center ${h2}`}>{t("how.title")}</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-4">
            {steps.map(({ key, Icon }, i) => (
              <li key={key} className="relative text-center">
                {/* The line to the next step: down on phones, across above. */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-1/2 top-16 h-10 w-0.5 bg-brand-blue/30 sm:top-8 sm:h-0.5 sm:w-[calc(100%+1rem)]"
                  />
                )}
                <span className="relative mx-auto flex size-16 items-center justify-center bg-brand-blue text-2xl font-bold text-white">
                  {i + 1}
                </span>
                <div className="relative mt-10 sm:mt-4">
                  <Icon aria-hidden="true" className={`mx-auto ${icon}`} />
                  <h3 className="mx-auto mt-2 max-w-56 text-lg font-bold">
                    {t(`how.${key}`)}
                  </h3>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {areas.length > 0 && (
        <section className={section}>
          <h2 className={h2}>{t("topics.title")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => {
              const Icon = topicIcons[area.slug] ?? FileText;
              return (
                <li key={area.documentId} className={card}>
                  <span className="flex size-12 items-center justify-center bg-brand-green-dark/10">
                    <Icon aria-hidden="true" className={icon} />
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{area.name}</h3>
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

      <section className={section}>
        <h2 className={h2}>{t("lawyers.title")}</h2>
        {lawyers.length ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {lawyers.map((provider) => (
              <LawyerCard
                key={provider.documentId}
                provider={provider}
                heading="h3"
              />
            ))}
          </ul>
        ) : (
          <p className={lead}>{t("lawyers.none")}</p>
        )}
        <Link href="/our-lawyers" className={`mt-4 ${textLink}`}>
          {t("lawyers.all")}
        </Link>
      </section>

      <div className="bg-brand-blue text-white">
        <section
          className={`${section} grid items-center gap-10 text-center lg:grid-cols-2 lg:text-start`}
        >
          <div>
            <h2 className={h2}>{t("matching.title")}</h2>
            <p className="mt-3 text-lg">{t("matching.text")}</p>
            <Link
              href="/help"
              className="mt-6 inline-flex min-h-12 items-center bg-white px-8 py-3 font-bold text-brand-blue hover:bg-neutral-100 focus-visible:outline-white"
            >
              {t("getHelp")}
            </Link>
          </div>
          <ChatExample />
        </section>
      </div>

      <section className={section}>
        <h2 className={h2}>{t("ways.title")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {ways.map(({ key, Icon, href }) => (
            <li key={key} className={card}>
              <Icon aria-hidden="true" className={icon} />
              <h3 className="mt-3 text-lg font-bold">
                {t(`ways.${key}.title`)}
              </h3>
              <p className="mt-1 text-neutral-700">{t(`ways.${key}.text`)}</p>
              {href ? (
                <Link href={href} className={textLink}>
                  {t("getHelp")}
                </Link>
              ) : (
                <p className="mt-3 inline-block bg-neutral-100 px-2 py-1 text-sm font-bold">
                  {t("ways.soon")}
                </p>
              )}
            </li>
          ))}
        </ul>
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
            className="mt-6 inline-flex min-h-12 items-center bg-white px-8 py-3 font-bold text-brand-green-dark hover:bg-neutral-100 focus-visible:outline-white"
          >
            {t("offerAid")}
          </Link>
        </section>
      </div>
    </>
  );
}
