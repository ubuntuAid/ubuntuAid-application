import { getTranslations } from "next-intl/server";
import { container } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { footerLinks, socialLinks } from "./links";

export async function Footer() {
  const t = await getTranslations();
  const linkClass = "flex min-h-11 items-center hover:underline";
  return (
    <footer className="mt-16 border-t border-neutral-200">
      <div className={`${container} py-8`}>
        <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap">
          {footerLinks.map(({ href, key }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>
                {t(`footer.links.${key}`)}
              </Link>
            </li>
          ))}
          {socialLinks.map(({ href, name }) => (
            <li key={href}>
              <a href={href} rel="noopener noreferrer" className={linkClass}>
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-neutral-600">{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
