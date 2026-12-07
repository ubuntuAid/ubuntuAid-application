import { BadgeCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Provider } from "@/lib/strapi";

export async function Badges({ provider }: { provider: Provider }) {
  const t = await getTranslations("providers");
  return (
    <ul className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
      {provider.isDemo && (
        <li className="rounded-md bg-amber-200 px-2 py-1">{t("demo")}</li>
      )}
      {provider.verificationStatus === "verified" && !provider.isDemo && (
        <li className="rounded-md flex items-center gap-1 border border-brand-green-dark px-2 py-1 text-brand-green-dark">
          <BadgeCheck aria-hidden="true" className="size-4" />
          {t("verified")}
        </li>
      )}
      {provider.acceptsProBono && (
        <li className="rounded-md border border-neutral-300 px-2 py-1">{t("proBono")}</li>
      )}
    </ul>
  );
}
