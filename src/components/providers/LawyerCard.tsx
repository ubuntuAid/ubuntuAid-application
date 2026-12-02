import { MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { card } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Provider } from "@/lib/strapi";
import { Badges } from "./Badges";

export async function LawyerCard({
  provider,
  heading: Heading = "h2",
}: {
  provider: Provider;
  heading?: "h2" | "h3";
}) {
  const t = await getTranslations("providers");
  return (
    <li className={card}>
      <Heading className="text-xl font-bold">
        <Link
          href={`/our-lawyers/${provider.slug}`}
          className="flex min-h-11 items-center text-brand-blue underline underline-offset-4"
        >
          <bdi>{provider.name}</bdi>
        </Link>
      </Heading>
      <p>{t(`type.${provider.type}`)}</p>
      {provider.practiceAreas?.length ? (
        <p className="mt-2 text-neutral-700">
          {provider.practiceAreas.map((a) => a.name).join(" · ")}
        </p>
      ) : null}
      {provider.locations?.length ? (
        <p className="mt-2 flex items-center gap-1 text-neutral-700">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {provider.locations.map((l) => l.district).join(" · ")}
        </p>
      ) : null}
      <Badges provider={provider} />
    </li>
  );
}
