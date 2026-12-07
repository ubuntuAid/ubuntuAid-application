import { Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { floating, Initials, VerifiedMark } from "../mock";

// Made-up names. The second one is the match.
const lawyers = [
  { name: "Grace N.", tone: "bg-amber-300", match: false },
  { name: "Joseph M.", tone: "bg-sky-200", match: true },
  { name: "David O.", tone: "bg-emerald-200", match: false },
];

export async function MatchArt() {
  const t = await getTranslations("home.finder.art");
  return (
    <div className="mx-auto w-full max-w-xs">
      <ul className="grid gap-2">
        {lawyers.map(({ name, tone, match }) => (
          <li
            key={name}
            className={`flex items-center gap-3 rounded-2xl p-3 ${floating} ${match ? "border-2 border-brand-blue" : "finder-dim opacity-30"}`}
          >
            <Initials name={name} tone={tone} />
            <div className="min-w-0 flex-1">
              <p className="font-bold">
                <bdi dir="ltr">{name}</bdi>
              </p>
              <VerifiedMark label={t("verifiedLawyer")} />
            </div>
            {match && (
              <span
                className="finder-pop bg-brand-blue px-2 py-1 text-xs font-bold text-white"
                style={{ animationDelay: "1.6s" }}
              >
                {t("matched")}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p
        className="finder-pop mt-3 flex items-center justify-center gap-2 font-bold text-brand-green-dark"
        style={{ animationDelay: "2.2s" }}
      >
        <Phone className="size-4" />
        {t("willCall")}
      </p>
    </div>
  );
}
