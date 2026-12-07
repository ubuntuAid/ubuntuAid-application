import { Bell, MapPin, MessageSquare, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { floating, Initials, VerifiedMark } from "./mock";

/** A made-up lawyer. Wide screens only. */
export async function LawyerProfileCard() {
  const t = await getTranslations("home.howArt");
  return (
    <div
      className={`absolute start-4 top-28 hidden w-70 gap-3 rounded-2xl p-4 lg:grid ${floating}`}
    >
      <div className="flex items-center gap-3">
        <Initials name={t("lawyerName")} tone="bg-amber-300" />
        <div>
          <p className="text-lg font-bold">
            <bdi dir="ltr">{t("lawyerName")}</bdi>
          </p>
          <VerifiedMark label={t("verifiedLawyer")} />
        </div>
      </div>
      <p className="text-[13px] text-neutral-600">
        {t("asylum")} · {t("city")}
        <br />
        {t("speaks")}
      </p>
      <div className="flex gap-2.5">
        {[Phone, MessageSquare, MapPin].map((Icon, i) => (
          <span
            key={i}
            className="flex size-10 items-center justify-center rounded-full bg-brand-green-dark text-white"
          >
            <Icon className="size-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** The one floating card kept on phones: it sits over the foot of the phone. */
export async function AssignedCard() {
  const t = await getTranslations("home.howArt");
  return (
    <div
      className={`absolute end-0 bottom-3 start-0 rounded-2xl p-4 md:start-auto md:top-20 md:bottom-auto md:w-60 lg:end-4 lg:w-72 ${floating}`}
    >
      <span className="absolute -end-1 -top-4 flex size-11 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg">
        <Bell className="size-5" />
      </span>
      <p className="text-xs font-bold text-neutral-600 uppercase">
        {t("request")} <bdi dir="ltr">UA-7K3P</bdi>
      </p>
      <p className="mt-2 leading-snug font-bold">{t("assigned")}</p>
      <p className="mt-1 text-sm text-neutral-600">{t("contact")}</p>
    </div>
  );
}
