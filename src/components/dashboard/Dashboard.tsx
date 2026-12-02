import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/actions/auth";
import type { RequestStatus } from "@/actions/status";
import { secondaryClass } from "@/components/ui/form";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { callStrapi } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { getPracticeAreas } from "@/lib/strapi";

type Application = {
  data: {
    name: string;
    verificationStatus: "pending" | "verified" | "rejected" | "suspended";
  };
};

type Requests = {
  data: {
    documentId: string;
    referenceCode: string;
    language: Locale;
    status: RequestStatus;
    createdAt: string;
    description?: string | null;
    contactPhone: string;
    location?: string | null;
    practiceArea: { documentId: string; name: string } | null;
  }[];
  meta: { pagination: { page: number; pageCount: number } };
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

  const application = await callStrapi<Application>("my/provider", { token });
  // An expired or revoked token: sign in again.
  if (!application.ok && application.status === 401) {
    redirect(`/${locale}/login`);
  }

  const t = await getTranslations("dashboard");
  const leave = (
    <form action={signOut} className="mt-8">
      <input type="hidden" name="locale" value={locale} />
      <button type="submit" className={secondaryClass}>
        {t("signOut")}
      </button>
    </form>
  );

  if (!application.ok) {
    return (
      <>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="mt-3">
          {[403, 404].includes(application.status)
            ? t("noProfile")
            : t("unavailable")}
        </p>
        {leave}
      </>
    );
  }

  const { name, verificationStatus } = application.data.data;
  if (verificationStatus !== "verified") {
    return (
      <>
        <h1 className="text-2xl font-bold">
          {t(`application.${verificationStatus}.title`)}
        </h1>
        <p className="mt-2">
          <bdi>{name}</bdi>
        </p>
        <p className="mt-3">{t(`application.${verificationStatus}.text`)}</p>
        {leave}
      </>
    );
  }

  const page = Math.max(1, Number((await searchParams).page) || 1);
  const [requests, areas, language, status] = await Promise.all([
    callStrapi<Requests>(`my/help-requests?page=${page}`, { token }),
    getPracticeAreas(locale),
    getTranslations("languageNames"),
    getTranslations("status.values"),
  ]);
  const areaNames = new Map(areas.map((a) => [a.documentId, a.name]));
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "Africa/Kampala",
  });

  return (
    <>
      <p>
        <bdi>{name}</bdi>
      </p>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      {!requests.ok ? (
        <p className="mt-4">{t("unavailable")}</p>
      ) : requests.data.data.length === 0 ? (
        <p className="mt-4">{t("none")}</p>
      ) : (
        <ul className="mt-4 grid gap-4">
          {requests.data.data.map((request) => (
            <li
              key={request.documentId}
              className="rounded-xl border border-neutral-300 p-4"
            >
              <h2 className="text-lg font-bold">
                <bdi>{request.referenceCode}</bdi> · {status(request.status)}
              </h2>
              <p>
                {request.practiceArea &&
                  (areaNames.get(request.practiceArea.documentId) ??
                    request.practiceArea.name)}
              </p>
              <p className="text-sm text-neutral-700">
                {date.format(new Date(request.createdAt))} ·{" "}
                {language(request.language)}
              </p>
              {request.description && (
                <p dir="auto" className="mt-2 break-words whitespace-pre-wrap">
                  {request.description}
                </p>
              )}
              {request.location && (
                <p className="mt-2">
                  {t("location")}: <bdi>{request.location}</bdi>
                </p>
              )}
              <p className="mt-2">
                {t("phone")}:{" "}
                <a
                  href={`tel:${request.contactPhone}`}
                  dir="ltr"
                  className="text-brand-blue underline"
                >
                  {request.contactPhone}
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}
      {requests.ok && requests.data.meta.pagination.pageCount > 1 && (
        <nav className="mt-4 flex gap-6">
          {page > 1 && (
            <Link
              href={`/dashboard?page=${page - 1}`}
              className="text-brand-blue underline"
            >
              {t("previous")}
            </Link>
          )}
          {page < requests.data.meta.pagination.pageCount && (
            <Link
              href={`/dashboard?page=${page + 1}`}
              className="text-brand-blue underline"
            >
              {t("next")}
            </Link>
          )}
        </nav>
      )}
      {leave}
    </>
  );
}
