import { BadgeCheck, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { floating, Initials } from "../mock";

// TODO: replace with UbuntuAid's real due-diligence steps (message keys too).
const checks = [
  "todoCheck1",
  "todoCheck2",
  "todoCheck3",
] as const;

/** A made-up application being checked off. */
export async function CheckedArt() {
  const t = await getTranslations("home.finder.art");
  return (
    <div className={`mx-auto w-full max-w-xs rounded-2xl p-5 ${floating}`}>
      <div className="flex items-center gap-3">
        <Initials name={t("applicant")} tone="bg-amber-300" />
        <p>
          <bdi dir="ltr" className="block font-bold">
            {t("applicant")}
          </bdi>
          <span className="text-sm text-neutral-600">{t("application")}</span>
        </p>
      </div>
      <ul className="mt-4 grid gap-3">
        {checks.map((key, i) => (
          <li key={key} className="flex items-center gap-3 text-sm">
            <span className="flex size-6 shrink-0 items-center justify-center border border-neutral-300">
              <Check
                className="finder-pop size-4 text-brand-green-dark"
                style={{ animationDelay: `${0.5 + i * 0.6}s` }}
              />
            </span>
            {t(key)}
          </li>
        ))}
      </ul>
      <p
        className="finder-pop mt-4 flex items-center justify-center gap-2 rounded-lg bg-brand-green-dark p-2 font-bold text-white"
        style={{ animationDelay: "2.4s" }}
      >
        <BadgeCheck className="size-5" />
        {t("verified")}
      </p>
    </div>
  );
}
