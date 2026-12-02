"use client";

import { ChevronDown, Globe } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { useCloseOnNavigate } from "./useCloseOnNavigate";

type Props = { label: string; current: Locale };

export function LanguageSwitcher({ label, current }: Props) {
  const { ref, pathname } = useCloseOnNavigate();
  return (
    <details ref={ref} className="relative">
      <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1 rounded-lg px-2 [&::-webkit-details-marker]:hidden">
        <Globe aria-hidden="true" className="size-5" />
        <span className="sr-only">{label}:</span>
        <span className="max-[420px]:sr-only">{localeNames[current]}</span>
        <ChevronDown aria-hidden="true" className="size-4" />
      </summary>
      <ul className="absolute end-0 z-30 mt-1 w-44 rounded-xl border border-neutral-200 bg-white p-1 shadow-md">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              prefetch={false}
              aria-current={locale === current ? "true" : undefined}
              className="flex min-h-11 items-center rounded-lg px-3 hover:bg-neutral-100 aria-[current]:font-bold"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
