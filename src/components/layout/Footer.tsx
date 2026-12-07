import { getTranslations } from "next-intl/server";
import { container } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { footerColumns, socialLinks } from "./links";

export async function Footer() {
  const t = await getTranslations();
  const linkClass = "flex min-h-11 items-center hover:underline";
  return (
    <footer className="mt-16 border-t border-neutral-200">
      <div className={`${container} py-8`}>
        <div className="grid gap-6 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.key}>
              <h2 className="font-bold">{t(`footer.columns.${column.key}`)}</h2>
              <ul>
                {column.links.map(({ href, key }) => (
                  <li key={href}>
                    <Link href={href} className={linkClass}>
                      {t(`footer.links.${key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {socialLinks.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-4">
            {socialLinks.map(({ href, name }) => (
              <li key={href}>
                <a href={href} rel="noopener noreferrer" className={linkClass}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
          {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
