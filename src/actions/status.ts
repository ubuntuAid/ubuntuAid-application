"use server";

import { callStrapi } from "@/lib/api";
import { text } from "@/lib/form";

export type RequestStatus =
  | "new"
  | "triaged"
  | "assigned"
  | "in_progress"
  | "referred"
  | "closed";

export type StatusState = {
  attempt: number;
  referenceCode: string;
  status?: RequestStatus;
  error?: "invalid" | "notFound" | "tooMany" | "network";
};

export async function checkStatus(
  previous: StatusState,
  form: FormData,
): Promise<StatusState> {
  const referenceCode = text(form, "referenceCode").slice(0, 20);
  const phoneLast4 = text(form, "phoneLast4").replace(/\s/g, "");
  const base = { attempt: previous.attempt + 1, referenceCode };
  if (!referenceCode || !/^\d{4}$/.test(phoneLast4)) {
    return { ...base, error: "invalid" };
  }
  const result = await callStrapi<{ data: { status: RequestStatus } }>(
    "help-request-status",
    { body: { data: { referenceCode, phoneLast4 } } },
  );
  if (result.ok) return { ...base, status: result.data.data.status };
  const errors = { 400: "invalid", 404: "notFound", 429: "tooMany" } as const;
  return {
    ...base,
    error: errors[result.status as keyof typeof errors] ?? "network",
  };
}
