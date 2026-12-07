import { Clock, Languages, MapPin, Plane } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { floating } from "../mock";

const tags = [
  { key: "asylum", Icon: Plane },
  { key: "language", Icon: Languages },
  { key: "city", Icon: MapPin },
  { key: "urgent", Icon: Clock },
] as const;

/** A made-up request being read. */
export async function RequestArt() {
  const t = await getTranslations("home.finder.art");
  return (
    <div className={`mx-auto w-full max-w-xs rounded-2xl p-5 ${floating}`}>
      <p className="text-xs font-bold text-neutral-600 uppercase">
        {t("request")} <bdi dir="ltr">UA-7K3P</bdi>
      </p>
      <div className="mt-3 grid gap-2">
        <span className="h-2 w-full bg-neutral-200" />
        <span className="h-2 w-5/6 bg-neutral-200" />
        <span className="h-2 w-2/3 bg-neutral-200" />
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {tags.map(({ key, Icon }, i) => (
          <li
            key={key}
            className="finder-pop flex items-center gap-1.5 rounded-full bg-brand-blue/10 px-3 py-1.5 text-sm font-bold text-brand-blue"
            style={{ animationDelay: `${0.4 + i * 0.5}s` }}
          >
            <Icon className="size-4" />
            {t(key)}
          </li>
        ))}
      </ul>
    </div>
  );
}
