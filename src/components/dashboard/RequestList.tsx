import { getMessages, getTranslations } from "next-intl/server";
import type { RequestStatus } from "@/actions/status";
import { card, textLink } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { callStrapi } from "@/lib/api";
import { getPracticeAreas } from "@/lib/strapi";
import type messages from "@/messages/en.json";
import { RequestUpdateForm } from "./RequestUpdateForm";

type Requests = {
  data: {
    documentId: string;
    referenceCode: string;
    language: Locale;
    status: RequestStatus;
    createdAt: string;
    // Sent only to the assigned provider, never to partners.
    description?: string | null;
    contactPhone?: string;
    location?: string | null;
    providerNotes?: string | null;
    practiceArea: { documentId: string; name: string } | null;
  }[];
  meta: { pagination: { page: number; pageCount: number } };
};

/** Strapi decides which requests and which fields this account may see. */
export async function RequestList({
  locale,
  token,
  page,
  canUpdate = false,
}: {
  locale: Locale;
  token: string;
  page: number;
  canUpdate?: boolean;
}) {
  const [requests, areas, t, language, status] = await Promise.all([
    callStrapi<Requests>(`my/help-requests?page=${page}`, { token }),
    getPracticeAreas(locale),
    getTranslations("dashboard"),
    getTranslations("languageNames"),
    getTranslations("status.values"),
  ]);
  if (!requests.ok) return <p className="mt-6">{t("unavailable")}</p>;
  const { data, meta } = requests.data;
  if (!data.length) return <p className="mt-6">{t("none")}</p>;

  const updateText = ((await getMessages()) as typeof messages).dashboard
    .update;
  const statusNames = {
    in_progress: status("in_progress"),
    referred: status("referred"),
    closed: status("closed"),
  };
  const areaNames = new Map(areas.map((a) => [a.documentId, a.name]));
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "Africa/Kampala",
  });

  return (
    <>
      <ul className="mt-6 grid gap-4">
        {data.map((request) => (
          <li key={request.documentId} className={card}>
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
              <p dir="auto" className="mt-3 break-words whitespace-pre-wrap">
                {request.description}
              </p>
            )}
            {request.location && (
              <p className="mt-2">
                {t("location")}: <bdi>{request.location}</bdi>
              </p>
            )}
            {request.contactPhone && (
              <p className="mt-2">
                {t("phone")}:{" "}
                <a
                  href={`tel:${request.contactPhone}`}
                  dir="ltr"
                  className={textLink}
                >
                  {request.contactPhone}
                </a>
              </p>
            )}
            {canUpdate &&
              (request.status === "closed" ? (
                <>
                  <p className="mt-3 font-bold">{updateText.finalNote}</p>
                  {request.providerNotes && (
                    <p
                      dir="auto"
                      className="mt-2 break-words whitespace-pre-wrap"
                    >
                      {request.providerNotes}
                    </p>
                  )}
                </>
              ) : (
                <RequestUpdateForm
                  documentId={request.documentId}
                  status={request.status}
                  providerNotes={request.providerNotes ?? ""}
                  t={updateText}
                  statusNames={statusNames}
                />
              ))}
          </li>
        ))}
      </ul>
      {meta.pagination.pageCount > 1 && (
        <nav className="mt-4 flex gap-6">
          {page > 1 && (
            <Link href={`/dashboard?page=${page - 1}`} className={textLink}>
              {t("previous")}
            </Link>
          )}
          {page < meta.pagination.pageCount && (
            <Link href={`/dashboard?page=${page + 1}`} className={textLink}>
              {t("next")}
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
