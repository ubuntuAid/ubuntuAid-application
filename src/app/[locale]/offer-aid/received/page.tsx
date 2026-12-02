import { narrow, h1, textLink } from "@/components/ui/styles";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/offer-aid/received">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "received" });
  return {
    ...pageMetadata(locale, "/offer-aid/received", t("title"), t("intro")),
    robots: { index: false },
  };
}

export default async function Received() {
  const t = await getTranslations("received");
  return (
    <div className={narrow}>
      <h1 className={h1}>{t("title")}</h1>
      <p className="mt-3">{t("intro")}</p>
      <p className="mt-3">{t("next")}</p>
      <p className="mt-6">
        <Link href="/login" className={textLink}>
          {t("signIn")}
        </Link>
      </p>
    </div>
  );
}
