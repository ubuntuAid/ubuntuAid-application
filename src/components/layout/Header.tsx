import Image from "next/image";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { links } from "./links";

export async function Header() {
  const t = await getTranslations("nav");
  const items = links.map(({ href, key }) => (
    <li key={href}>
      <Link href={href} className="block px-3 py-3 font-bold hover:underline">
        {t(key)}
      </Link>
    </li>
  ));

  return (
    <header>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/">
          <Image
            src="/ubuntuAid-logo.svg"
            alt="UbuntuAid"
            width={160}
            height={48}
            className="h-10 w-auto"
            unoptimized
            loading="eager"
          />
        </Link>
        <Suspense>
          <LanguageSwitcher label={t("language")} />
        </Suspense>
      </div>
      <nav aria-label={t("main")} className="bg-brand-green-dark text-white">
        <div className="mx-auto max-w-5xl px-1">
          {/* <details> gives a mobile menu with no JavaScript. */}
          <details className="sm:hidden">
            <summary className="cursor-pointer px-3 py-3 font-bold">
              {t("menu")}
            </summary>
            <ul>{items}</ul>
          </details>
          <ul className="hidden gap-2 sm:flex">{items}</ul>
        </div>
      </nav>
    </header>
  );
}
