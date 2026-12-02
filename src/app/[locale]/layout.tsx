import { Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { direction, routing } from "@/i18n/routing";
import "../globals.css";

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("nav");

  return (
    <html lang={locale} dir={direction(locale)} className={roboto.variable}>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-neutral-900 antialiased">
        {/* No messages are sent to the browser: client components get strings as props. */}
        <NextIntlClientProvider messages={null}>
          <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
            {t("skip")}
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
