"use server";

import { redirect } from "next/navigation";
import { callStrapi } from "@/lib/api";
import { clearSession, getSession, setSession } from "@/lib/auth";
import { formLocale, text } from "@/lib/form";

export type LoginState = {
  attempt: number;
  email: string;
  error?: "wrong" | "tooMany" | "network";
};

export async function signIn(
  previous: LoginState,
  form: FormData,
): Promise<LoginState> {
  const locale = formLocale(form);
  const email = text(form, "email").toLowerCase().slice(0, 120);
  const password = String(form.get("password") ?? "");
  const base = { attempt: previous.attempt + 1, email };
  if (!email || !password) return { ...base, error: "wrong" };

  const result = await callStrapi<{ jwt: string }>("auth/local", {
    body: { identifier: email, password },
  });
  if (!result.ok) {
    if (result.status === 429) return { ...base, error: "tooMany" };
    // Wrong password, unknown address and blocked accounts all look the same.
    return { ...base, error: result.status === 400 ? "wrong" : "network" };
  }
  await setSession(result.data.jwt);
  redirect(`/${locale}/dashboard`);
}

export async function signOut(form: FormData) {
  const locale = formLocale(form);
  const token = await getSession();
  if (token) await callStrapi("auth/logout", { token, body: {} });
  await clearSession();
  redirect(`/${locale}/login`);
}
