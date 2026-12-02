import { Languages, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { primaryClass, secondaryClass } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Provider } from "@/lib/strapi";
import { Avatar } from "./Avatar";
import { Badges } from "./Badges";
import { providerDetails } from "./details";

/** One card in the directory grid. */
export async function LawyerRow({
  provider,
  locale,
}: {
  provider: Provider;
  locale: Locale;
}) {
  const t = await getTranslations("providers");
  const { languages, places } = providerDetails(provider, locale);
  const href = `/our-lawyers/${provider.slug}`;
  const fact = "flex items-center gap-2 text-neutral-700";

  return (
    <li className="flex flex-col border border-neutral-200 p-4 shadow-xs">
      <div className="flex items-start gap-3">
        <Avatar provider={provider} className="size-16" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-snug font-bold">
            <Link href={href} className="text-brand-blue hover:underline">
              <bdi>{provider.name}</bdi>
            </Link>
          </h2>
          <p>{t(`type.${provider.type}`)}</p>
        </div>
      </div>
      <div className="flex-1">
        <Badges provider={provider} />
        <div className="mt-3 grid gap-1 text-sm">
          {places.length > 0 && (
            <p className={fact}>
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <bdi>
                {places.map((p) => `${p.district}, ${p.country}`).join(" · ")}
              </bdi>
            </p>
          )}
          {languages.length > 0 && (
            <p className={fact}>
              <Languages aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only">{t("languages")}:</span>
              {languages.join(" · ")}
            </p>
          )}
        </div>
        {provider.practiceAreas?.length ? (
          <ul aria-label={t("areas")} className="mt-3 flex flex-wrap gap-2">
            {provider.practiceAreas.map((area) => (
              <li
                key={area.documentId}
                className="border border-neutral-300 px-2 py-1 text-sm"
              >
                {area.name}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="mt-4 grid gap-2 border-t border-neutral-200 pt-4">
        {/* Demo records never get a clickable number. */}
        {provider.phone && !provider.isDemo && (
          <a href={`tel:${provider.phone}`} className={secondaryClass}>
            <Phone aria-hidden="true" className="size-4" />
            {t("call")} <bdi dir="ltr">{provider.phone}</bdi>
          </a>
        )}
        <Link href={href} className={primaryClass}>
          {t("view")}
          <span className="sr-only">
            : <bdi>{provider.name}</bdi>
          </span>
        </Link>
      </div>
    </li>
  );
}
