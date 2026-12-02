"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { localeNames, routing } from "@/i18n/routing";

export function LanguageSwitcher({ label }: { label: string }) {
  const pathname = usePathname();
  return (
    <ul aria-label={label} className="flex flex-wrap text-sm">
      {routing.locales.map((locale) => (
        <li key={locale}>
          <Link
            href={pathname}
            locale={locale}
            lang={locale}
            prefetch={false}
            className="block px-2 py-2 text-brand-blue underline"
          >
            {localeNames[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
