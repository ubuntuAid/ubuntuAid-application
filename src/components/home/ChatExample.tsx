import { Scale, UserCheck, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";

/**
 * An example of how a request moves along, as chat cards. No real or invented
 * people, and nothing here is legal advice. Animation is CSS only (globals.css).
 */
export async function ChatExample() {
  const t = await getTranslations("home.chat");
  const messages = [
    { key: "ask", who: "you", Icon: UserRound, mine: true },
    { key: "received", who: "team", Icon: Scale, mine: false },
    { key: "matched", who: "team", Icon: UserCheck, mine: false },
  ] as const;

  return (
    <figure className="mx-auto w-full max-w-md text-start">
      <figcaption className="mb-3 text-sm font-bold">{t("label")}</figcaption>
      <ol className="grid gap-3">
        {messages.map(({ key, who, Icon, mine }) => (
          <li
            key={key}
            className={`chat-card flex w-[85%] items-start gap-3 bg-white p-4 text-neutral-900 shadow-md ${mine ? "justify-self-start" : "justify-self-end"}`}
          >
            <span className="flex size-10 shrink-0 items-center justify-center bg-brand-blue/10 text-brand-blue">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <p>
              <span className="block text-sm font-bold">{t(who)}</span>
              {t(key)}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
