import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Phone } from "./mock";

/** Picture of the first "Get help" step. Not a working form. */
export async function GetHelpPhone() {
  const t = await getTranslations("home.howArt");
  const other = ["work", "housing", "family"] as const;
  const option = "rounded-lg border px-2.5 py-2 text-[13px]";
  return (
    <Phone className="absolute inset-x-0 -bottom-14 mx-auto h-[25rem] w-60">
      <div className="px-4">
        <p className="text-lg font-bold">
          <span className="text-brand-blue">Ubuntu</span>
          <span className="text-brand-green-dark">Aid</span>
        </p>
        <p className="mt-2 text-[11px] font-bold text-neutral-600 uppercase">
          {t("step")}
        </p>
        <p className="mt-1 leading-tight font-bold">{t("question")}</p>
        <div className="mt-2 grid gap-1.5">
          <p
            className={`${option} flex items-center justify-between gap-2 border-2 border-brand-blue bg-brand-blue/5 font-bold`}
          >
            {t("asylum")}
            <Check className="size-4 shrink-0 text-brand-blue" />
          </p>
          {other.map((key) => (
            <p key={key} className={`${option} border-neutral-300`}>
              {t(key)}
            </p>
          ))}
          <p className="mt-1 rounded-lg bg-brand-blue p-2.5 text-center text-sm font-bold text-white">
            {t("next")}
          </p>
        </div>
      </div>
    </Phone>
  );
}
