import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { floating, Initials, VerifiedMark } from "./mock";

export async function QuestionBubble() {
  const t = await getTranslations("home.channelsArt");
  return (
    <div
      className={`relative z-10 rounded-2xl p-5 md:absolute md:start-6 md:top-0 md:w-96 ${floating}`}
    >
      <p className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-[13px] font-bold text-slate-700">
        {t("label")}
      </p>
      <p className="mt-2 text-xl leading-snug font-bold">{t("question")}</p>
      <span className="absolute start-44 -bottom-2 size-4 rotate-45 bg-white" />
    </div>
  );
}

export async function GuideCard() {
  const t = await getTranslations("home.channelsArt");
  return (
    <div
      className={`absolute start-0 bottom-8 z-10 hidden w-52 rounded-2xl p-4 md:block ${floating}`}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-green-dark/10 text-brand-green-dark">
          <BookOpen className="size-5" />
        </span>
        <p className="leading-tight font-bold">
          <span className="block text-xs text-brand-green-dark uppercase">
            {t("guideLabel")}
          </span>
          {t("guideTitle")}
        </p>
      </div>
      <p className="mt-2 text-[13px] text-neutral-600">{t("guideText")}</p>
    </div>
  );
}

export async function ReplyCard() {
  const t = await getTranslations("home.channelsArt");
  return (
    <div
      className={`absolute end-0 top-72 z-10 hidden w-52 rounded-2xl p-4 md:block ${floating}`}
    >
      <div className="flex items-center gap-2.5">
        <Initials name={t("lawyerName")} tone="bg-sky-200" />
        <div>
          <p className="font-bold">
            <bdi dir="ltr">{t("lawyerName")}</bdi>
          </p>
          <VerifiedMark label={t("verifiedLawyer")} />
        </div>
      </div>
      <p className="mt-2 text-[13px] text-slate-700">{t("reply")}</p>
    </div>
  );
}
