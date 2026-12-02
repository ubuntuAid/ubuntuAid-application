import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { links } from "./links";

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="mt-12 bg-brand-green-dark text-white">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <ul className="flex flex-wrap gap-4">
          {links.map(({ href, key }) => (
            <li key={href}>
              <Link href={href} className="underline">
                {t(`nav.${key}`)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
