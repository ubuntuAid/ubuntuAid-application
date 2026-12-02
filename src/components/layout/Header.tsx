import Image from "next/image";
import { locale as rootLocale } from "next/root-params";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { container } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { links } from "./links";
import { MobileMenu } from "./MobileMenu";

export async function Header() {
  const t = await getTranslations("nav");
  const locale = (await rootLocale()) as Locale;
  const items = links.map(({ href, key }) => ({ href, label: t(key) }));

  return (
    <header className="border-b border-neutral-200">
      <div className={`${container} flex min-h-16 items-center gap-2`}>
        <Link href="/" className="flex min-h-11 items-center">
          <Image
            src="/ubuntuAid-logo.svg"
            alt="UbuntuAid"
            width={160}
            height={48}
            className="h-9 w-auto"
            unoptimized
            loading="eager"
          />
        </Link>
        <nav aria-label={t("main")} className="ms-6 max-md:hidden">
          <ul className="flex gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-3 font-bold hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-1 self-stretch">
          <Suspense>
            <LanguageSwitcher label={t("language")} current={locale} />
          </Suspense>
          <Link
            href="/login"
            className="flex items-center self-stretch bg-brand-blue px-7 font-bold text-white hover:brightness-90 focus-visible:-outline-offset-4 focus-visible:outline-white max-md:hidden"
          >
            {t("signIn")}
          </Link>
          <Suspense>
            <MobileMenu label={t("menu")} items={items} signIn={t("signIn")} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
