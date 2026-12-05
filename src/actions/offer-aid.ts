"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { callStrapi } from "@/lib/api";
import {
  formLocale,
  isBot,
  normalisePhone,
  PROVIDER_LANGUAGES,
  text,
} from "@/lib/form";

const schema = z.object({
  name: z.string().min(2).max(120),
  type: z.enum(["lawyer", "paralegal", "organisation"]),
  practiceAreas: z.array(z.string().min(1)).min(1).max(12),
  languages: z.array(z.enum(PROVIDER_LANGUAGES)).min(1),
  district: z.string().min(2).max(80),
  country: z.enum(["UG", "KE"]),
  barNumber: z.string().max(60),
  phone: z.string().transform(normalisePhone).pipe(z.string()),
  email: z.email().max(120),
  bio: z.string().max(600),
  password: z
    .string()
    .min(10)
    .refine((value) => Buffer.byteLength(value) <= 72),
  acceptsProBono: z.boolean(),
  consentToChecks: z.literal(true),
});

export type OfferState = {
  attempt: number;
  fields: string[];
  error?: "invalid" | "tooMany" | "notAccepted" | "network";
  /** Sent back to refill the form. Never includes the password. */
  values: Record<string, string | string[]>;
};

export async function registerProvider(
  previous: OfferState,
  form: FormData,
): Promise<OfferState> {
  const locale = formLocale(form);
  const values = {
    name: text(form, "name"),
    type: text(form, "type"),
    practiceAreas: form.getAll("practiceAreas").map(String),
    languages: form.getAll("languages").map(String),
    district: text(form, "district"),
    country: text(form, "country"),
    barNumber: text(form, "barNumber"),
    phone: text(form, "phone"),
    email: text(form, "email"),
    bio: text(form, "bio"),
    acceptsProBono: text(form, "acceptsProBono"),
  };
  const fail = (
    error: NonNullable<OfferState["error"]>,
    fields: string[] = [],
  ) => ({ attempt: previous.attempt + 1, error, fields, values });

  const parsed = schema.safeParse({
    ...values,
    password: String(form.get("password") ?? ""),
    acceptsProBono: values.acceptsProBono === "yes",
    consentToChecks: form.get("consentToChecks") === "yes",
  });
  if (!parsed.success) {
    return fail("invalid", [
      ...new Set(parsed.error.issues.map((issue) => String(issue.path[0]))),
    ]);
  }

  // A bot gets the same page as everyone else, and nothing is created.
  if (!isBot(form)) {
    const { barNumber, bio, ...data } = parsed.data;
    const result = await callStrapi("provider-registrations", {
      body: {
        data: { ...data, ...(barNumber && { barNumber }), ...(bio && { bio }) },
      },
    });
    if (!result.ok) {
      if (result.status === 429) return fail("tooMany");
      if (result.status === 403) return fail("notAccepted");
      if (result.status === 400) {
        // Our list of practice areas is out of date: reload it.
        if (result.fields.includes("practiceAreas")) {
          revalidateTag("practice-area", { expire: 0 });
        }
        return fail("invalid", result.fields);
      }
      return fail("network");
    }
  }
  redirect(`/${locale}/offer-aid/received`);
}
