import { getTranslations } from "next-intl/server";
import {
  container,
  h2,
  lead,
  primaryClass,
  textLink,
} from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { CheckedArt } from "./finder/CheckedArt";
import { MatchArt } from "./finder/MatchArt";
import { RequestArt } from "./finder/RequestArt";
import { StepTabs } from "./finder/StepTabs";

export async function FindLawyer() {
  const t = await getTranslations("home");
  const steps = [
    { key: "checked", art: <CheckedArt /> },
    { key: "read", art: <RequestArt /> },
    { key: "pick", art: <MatchArt /> },
  ] as const;

  return (
    <section className={`${container} py-12 sm:py-16`}>
      <h2 className={h2}>{t("finder.title")}</h2>
      <p className={lead}>{t("finder.intro")}</p>
      <StepTabs
        label={t("finder.title")}
        steps={steps.map(({ key, art }) => ({
          title: t(`finder.steps.${key}.title`),
          text: t(`finder.steps.${key}.text`),
          art,
        }))}
      />
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/help" className={`min-w-56 ${primaryClass}`}>
          {t("getHelp")}
        </Link>
        <Link href="/our-lawyers" className={textLink}>
          {t("finder.meet")}
        </Link>
      </div>
    </section>
  );
}
