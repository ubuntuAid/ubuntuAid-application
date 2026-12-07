import { Scale, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LawyerCard } from "@/components/providers/LawyerCard";
import { card, secondaryClass } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Provider } from "@/lib/strapi";

const PLACES = 3;

/**
 * Three places on the home page. Verified lawyers fill them; until there are
 * three, the rest are visibly empty and the last one invites lawyers to join.
 * Never fill a place with a made-up person.
 */
export async function LawyerPlaces({ lawyers }: { lawyers: Provider[] }) {
  const t = await getTranslations("home.lawyers");
  const empty = Math.max(PLACES - lawyers.length - 1, 0);

  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-3 [&>li]:bg-white">
      {lawyers.map((provider) => (
        <LawyerCard
          key={provider.documentId}
          provider={provider}
          heading="h3"
        />
      ))}
      {Array.from({ length: empty }, (_, i) => (
        <li
          key={i}
          // Decoration: the sentence above the cards says what they mean.
          aria-hidden="true"
          className="rounded-md hidden flex-col items-center justify-center gap-3 border-2 border-dashed border-neutral-300 p-6 sm:flex"
        >
          <span className="rounded-md flex size-16 items-center justify-center bg-brand-blue/10 text-brand-blue">
            <UserRound className="size-8" />
          </span>
          <span className="h-2 w-2/3 bg-neutral-200" />
          <span className="h-2 w-1/2 bg-neutral-200" />
          <span className="h-2 w-1/3 bg-neutral-200" />
        </li>
      ))}
      {lawyers.length < PLACES && (
        <li
          className={`flex flex-col items-center justify-center text-center ${card}`}
        >
          <span className="rounded-md flex size-16 items-center justify-center bg-brand-green-dark/10 text-brand-green-dark">
            <Scale aria-hidden="true" className="size-8" />
          </span>
          <h3 className="mt-3 text-lg font-bold">{t("inviteTitle")}</h3>
          <p className="mt-1 text-neutral-700">{t("inviteText")}</p>
          <Link href="/offer-aid" className={`mt-4 ${secondaryClass}`}>
            {t("invite")}
          </Link>
        </li>
      )}
    </ul>
  );
}
