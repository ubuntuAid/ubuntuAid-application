import { getTranslations } from "next-intl/server";
import { inputClass, primaryClass, textLink } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { PracticeArea, Provider } from "@/lib/strapi";
import { LawyerRow } from "./LawyerRow";

export type Filters = Record<string, string | string[] | undefined>;

export async function Directory({
  locale,
  providers,
  areas,
  filters,
}: {
  locale: Locale;
  providers: Provider[];
  areas: PracticeArea[];
  filters: Filters;
}) {
  const t = await getTranslations("providers");
  const one = (name: string) => {
    const value = filters[name];
    return typeof value === "string" ? value : "";
  };
  const area = one("area");
  const language = one("language");
  const district = one("district");
  const proBono = one("proBono") === "yes";

  const names = new Intl.DisplayNames([locale], { type: "language" });
  const unique = (values: string[]) => [...new Set(values)].sort();
  const languages = unique(providers.flatMap((p) => p.languages ?? []));
  const districts = unique(
    providers.flatMap((p) => p.locations?.map((l) => l.district) ?? []),
  );

  const found = providers.filter(
    (p) =>
      (!area || p.practiceAreas?.some((a) => a.slug === area)) &&
      (!language || p.languages?.includes(language)) &&
      (!district || p.locations?.some((l) => l.district === district)) &&
      (!proBono || p.acceptsProBono),
  );
  const filtered = Boolean(area || language || district || proBono);

  const select = (
    name: "area" | "language" | "district",
    value: string,
    options: [string, string][],
  ) => (
    <label className="block font-bold">
      {t(`filters.${name}`)}
      <select
        name={name}
        defaultValue={value}
        className={`${inputClass} font-normal`}
      >
        <option value="">{t("filters.any")}</option>
        {options.map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <form
        // Redrawn when the address changes, so the choices stay in step.
        key={[area, language, district, proBono].join("|")}
        action={`/${locale}/our-lawyers`}
        className="rounded-xl grid items-end gap-4 border border-neutral-200 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto]"
      >
        {select(
          "area",
          area,
          areas.map((a) => [a.slug, a.name]),
        )}
        {select(
          "language",
          language,
          languages.map((code) => [code, names.of(code) ?? code]),
        )}
        {select(
          "district",
          district,
          districts.map((d) => [d, d]),
        )}
        <label className="flex min-h-12 items-center gap-2">
          <input
            type="checkbox"
            name="proBono"
            value="yes"
            defaultChecked={proBono}
            className="size-5"
          />
          {t("proBono")}
        </label>
        <button type="submit" className={primaryClass}>
          {t("filters.apply")}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-center gap-x-4">
        <p role="status" className="font-bold">
          {t("count", { count: found.length })}
        </p>
        {filtered && (
          <Link href="/our-lawyers" className={textLink}>
            {t("filters.clear")}
          </Link>
        )}
      </div>

      {found.length === 0 ? (
        <p className="mt-4">
          {filtered ? t("filters.none") : t("empty")}{" "}
          <Link href="/help" className={textLink}>
            {t("helpButton")}
          </Link>
        </p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {found.map((p) => (
            <LawyerRow key={p.documentId} provider={p} locale={locale} />
          ))}
        </ul>
      )}
    </>
  );
}
