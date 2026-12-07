import { PageHeader } from "@/components/ui/PageHeader";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getMessages, getTranslations } from "next-intl/server";
import { ResetForm } from "@/components/auth/ResetForm";
import { narrow } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/reset-password">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "reset" });
  return {
    ...pageMetadata(locale, "/reset-password", t("title"), t("hint")),
    robots: { index: false },
    // The address carries a one-time code.
    referrer: "no-referrer",
  };
}

export default async function ResetPassword({
  searchParams,
}: PageProps<"/[locale]/reset-password">) {
  const { reset } = await getMessages();
  return (
    <>
      <PageHeader title={reset.title} />
      <div className={narrow}>
        <Suspense>
          <Form searchParams={searchParams} t={reset} />
        </Suspense>
      </div>
    </>
  );
}

async function Form({
  searchParams,
  t,
}: {
  searchParams: PageProps<"/[locale]/reset-password">["searchParams"];
  t: Parameters<typeof ResetForm>[0]["t"];
}) {
  const { code } = await searchParams;
  return <ResetForm code={typeof code === "string" ? code : ""} t={t} />;
}
