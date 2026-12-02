import { getTranslations } from "next-intl/server";
import type { Provider } from "@/lib/strapi";

export async function Badges({ provider }: { provider: Provider }) {
  const t = await getTranslations("providers");
  return (
    <ul className="mt-2 flex flex-wrap gap-2 text-sm font-bold">
      {provider.isDemo && (
        <li className="rounded bg-amber-200 px-2 py-1">{t("demo")}</li>
      )}
      {provider.verificationStatus === "verified" && !provider.isDemo && (
        <li className="rounded bg-brand-green-dark px-2 py-1 text-white">
          {t("verified")}
        </li>
      )}
      {provider.acceptsProBono && (
        <li className="rounded border px-2 py-1">{t("proBono")}</li>
      )}
    </ul>
  );
}
