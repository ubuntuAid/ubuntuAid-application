import { Heart, Languages, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { GetHelpPhone } from "./GetHelpPhone";
import { AssignedCard, LawyerProfileCard } from "./HowItWorksCards";

const steps = [
  { key: "verified", Icon: ShieldCheck, ring: "bg-brand-green-dark" },
  { key: "free", Icon: Heart, ring: "bg-brand-blue" },
  { key: "language", Icon: Languages, ring: "bg-brand-green-dark" },
] as const;

/** Three real steps, then a decorative picture of the service. */
export async function HowItWorksIllustration() {
  const t = await getTranslations("home");
  return (
    <>
      <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-4">
        {steps.map(({ key, Icon, ring }, i) => (
          <li key={key} className="relative flex flex-col items-center gap-3">
            {/* Dashed link to the next step: below on phones, across above. */}
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute start-1/2 top-full h-8 border-s-2 border-dashed border-brand-blue/40 sm:start-[calc(50%+3.5rem)] sm:top-10 sm:h-0 sm:w-[calc(100%-6rem)] sm:border-s-0 sm:border-t-2"
              />
            )}
            <span
              aria-hidden="true"
              className="flex size-20 items-center justify-center rounded-full bg-brand-blue/10"
            >
              <span
                className={`flex size-15 items-center justify-center rounded-full text-white ${ring}`}
              >
                <Icon className="size-7" />
              </span>
            </span>
            <h3 className="text-center text-xl font-bold">{t(`how.${key}`)}</h3>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-center text-sm text-neutral-700">
        {t("exampleNote")}
      </p>
      <div
        aria-hidden="true"
        className="relative mx-auto mt-2 h-[26rem] max-w-[960px] overflow-hidden"
      >
        <div className="absolute inset-x-0 bottom-0 mx-auto h-80 max-w-[640px] rounded-t-full bg-brand-blue/10" />
        <GetHelpPhone />
        <LawyerProfileCard />
        <AssignedCard />
      </div>
    </>
  );
}
