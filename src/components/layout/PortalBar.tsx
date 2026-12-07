import Image from "next/image";
import { locale as rootLocale } from "next/root-params";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/actions/auth";
import { container } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";

/** The bar for signed-in people. No public links: everything is on the dashboard. */
export async function PortalBar() {
  const [nav, dashboard] = await Promise.all([
    getTranslations("nav"),
    getTranslations("dashboard"),
  ]);
  const locale = (await rootLocale()) as Locale;

  return (
    <header className="border-b border-neutral-200">
      <div className={`${container} flex min-h-16 items-center gap-2`}>
        <Link href="/dashboard" className="flex min-h-11 items-center">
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
        <div className="ms-auto flex items-center gap-1">
          <Suspense>
            <LanguageSwitcher label={nav("language")} current={locale} />
          </Suspense>
          <form action={signOut}>
            <input type="hidden" name="locale" value={locale} />
            <button
              type="submit"
              className="rounded-md flex min-h-11 cursor-pointer items-center px-3 font-bold hover:underline"
            >
              {dashboard("signOut")}
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
