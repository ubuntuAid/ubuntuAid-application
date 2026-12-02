import {
  FileText,
  Globe,
  HandHelping,
  MessageSquareText,
  Phone,
  Smartphone,
  UserCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { LawyerCard } from "@/components/providers/LawyerCard";
import {
  accentClass,
  card,
  container,
  h2,
  lead,
  primaryClass,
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

const section = `${container} py-10 sm:py-14`;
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
  const ways = [
    { key: "web", Icon: Globe, href: "/help" },
    { key: "sms", Icon: Smartphone, href: null },
    { key: "call", Icon: Phone, href: null },
  ] as const;

  return (
    <>
      <section className={`${container} py-14 text-center sm:py-24`}>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          {t("title")}
        </h1>
        <p className={`mx-auto max-w-2xl ${lead}`}>{t("intro")}</p>
        <div className="mt-8 flex flex-col items-center gap-2">
          <Link href="/help" className={`${primaryClass} min-w-56 text-lg`}>
            {t("getHelp")}
          </Link>
          <Link href="/offer-aid" className={textLink}>
            {t("offerAid")}
          </Link>
          <p className="text-neutral-700">
            {t("asked")}{" "}
            <Link href="/help/status" className={textLink}>
              {t("checkRequest")}
            </Link>
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={h2}>{t("how.title")}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map(({ key, Icon }, i) => (
            <li key={key} className={card}>
              <Icon aria-hidden="true" className={icon} />
              <h3 className="mt-3 text-lg font-bold">
                {i + 1}. {t(`how.${key}`)}
              </h3>
            </li>
          ))}
        </ol>
      </section>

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
                <p className="mt-3 inline-block rounded-lg bg-neutral-100 px-2 py-1 text-sm font-bold">
                  {t("ways.soon")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {areas.length > 0 && (
        <section className={section}>
          <h2 className={h2}>{t("topics")}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {areas.map((area) => (
              <li key={area.documentId}>
                <Link
                  href={`/guides#${area.slug}`}
                  className="flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 px-4 hover:border-brand-blue"
                >
                  <FileText
                    aria-hidden="true"
                    className="size-4 text-brand-green-dark"
                  />
                  {area.name}
                </Link>
              </li>
            ))}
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

      <section className={section}>
        <div className={`${card} text-center sm:p-10`}>
          <p className="font-bold text-brand-green-dark">
            {t("forLawyers.label")}
          </p>
          <h2 className={`mt-1 ${h2}`}>{t("forLawyers.title")}</h2>
          <p className={`mx-auto max-w-xl ${lead}`}>{t("forLawyers.text")}</p>
          <Link href="/offer-aid" className={`mt-6 ${accentClass}`}>
            {t("offerAid")}
          </Link>
        </div>
      </section>
    </>
  );
}
