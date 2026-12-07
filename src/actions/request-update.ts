"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { callStrapi } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { text } from "@/lib/form";

export type UpdateState = {
  attempt: number;
  saved?: boolean;
  error?: "invalid" | "transition" | "notFound" | "tooMany" | "network";
};

const schema = z.object({
  documentId: z.string().min(1).max(60),
  status: z.enum(["in_progress", "referred", "closed"]).optional(),
  providerNotes: z.string().max(2000),
});

export async function updateRequest(
  previous: UpdateState,
  form: FormData,
): Promise<UpdateState> {
  const base = { attempt: previous.attempt + 1 };
  const parsed = schema.safeParse({
    documentId: text(form, "documentId"),
    status: text(form, "status") || undefined,
    providerNotes: text(form, "providerNotes"),
  });
  if (!parsed.success) return { ...base, error: "invalid" };

  const token = await getSession();
  if (!token) return { ...base, error: "network" };

  const { documentId, ...data } = parsed.data;
  const result = await callStrapi(`my/help-requests/${documentId}/update`, {
    body: { data },
    token,
  });
  if (!result.ok) {
    const errors = {
      400: "invalid",
      404: "notFound",
      409: "transition",
      429: "tooMany",
    } as const;
    return {
      ...base,
      error: errors[result.status as keyof typeof errors] ?? "network",
    };
  }
  revalidatePath("/[locale]/dashboard", "page");
  return { ...base, saved: true };
}
