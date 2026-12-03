import { getTranslations } from "next-intl/server";
import { localeNames, routing } from "@/i18n/routing";
import { GuideCard, QuestionBubble, ReplyCard } from "./ChannelsCards";
import { SmsPhone } from "./SmsPhone";

/** Decorative picture of asking by SMS, with the facts strip under it. */
export async function ChannelsIllustration() {
  const t = await getTranslations("home");
  return (
    <figure className="mx-auto w-full max-w-[620px]">
      <figcaption className="mb-2 text-center text-sm text-neutral-700">
        {t("exampleNote")}
      </figcaption>
      {/* Phones: the question, then the phone. Wider: cards float around it. */}
      <div aria-hidden="true" className="relative md:h-[640px]">
        <div className="absolute start-16 end-6 top-10 bottom-0 hidden rounded-[2rem] bg-brand-blue/10 md:block" />
        <QuestionBubble />
        <SmsPhone />
        <GuideCard />
        <ReplyCard />
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 bg-brand-blue/5 p-4 font-bold text-brand-blue">
        <li>{t("strip.free")}</li>
        <li>{t("strip.confidential")}</li>
        {routing.locales.map((locale) => (
          <li key={locale} lang={locale}>
            {localeNames[locale]}
          </li>
        ))}
      </ul>
    </figure>
  );
}
