import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/actions/auth";
import { secondaryClass } from "@/components/ui/form";
import { h1, lead } from "@/components/ui/styles";
import type { Locale } from "@/i18n/routing";
import { callStrapi } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { RequestList } from "./RequestList";

type Account = {
  data:
    | {
        role: "provider";
        provider: {
          name: string;
          verificationStatus:
            | "pending"
            | "verified"
            | "rejected"
            | "suspended";
        };
      }
    | { role: "partner"; organisation: { name: string } }
    | { role: "other" };
};

export async function Dashboard({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const token = await getSession();
  if (!token) redirect(`/${locale}/login`);

  const result = await callStrapi<Account>("my/account", { token });
  // An expired or revoked token: sign in again.
  if (!result.ok && result.status === 401) redirect(`/${locale}/login`);

  const t = await getTranslations("dashboard");
  const leave = (
    <form action={signOut} className="mt-10">
      <input type="hidden" name="locale" value={locale} />
      <button type="submit" className={secondaryClass}>
        {t("signOut")}
      </button>
    </form>
  );
  const message = (title: string, text: string, name?: string) => (
    <>
      <h1 className={h1}>{title}</h1>
      {name && (
        <p className="mt-2">
          <bdi>{name}</bdi>
        </p>
      )}
      <p className={lead}>{text}</p>
      {leave}
    </>
  );

  // Roles without a dashboard are refused by Strapi (403).
  const account = result.ok ? result.data.data : null;
  if (!account && !result.ok && result.status !== 403) {
    return message(t("title"), t("unavailable"));
  }
  if (!account || account.role === "other") {
    return message(t("title"), t("nothing"));
  }

  if (account.role === "provider") {
    const { name, verificationStatus } = account.provider;
    if (verificationStatus !== "verified") {
      return message(
        t(`application.${verificationStatus}.title`),
        t(`application.${verificationStatus}.text`),
        name,
      );
    }
  }

  const partner = account.role === "partner";
  const { page } = await searchParams;
  return (
    <>
      <p className="text-neutral-700">
        <bdi>
          {partner ? account.organisation.name : account.provider.name}
        </bdi>
      </p>
      <h1 className={h1}>{partner ? t("partnerTitle") : t("assignedTitle")}</h1>
      <RequestList
        locale={locale}
        token={token}
        page={Math.max(1, Number(page) || 1)}
      />
      {leave}
    </>
  );
}
