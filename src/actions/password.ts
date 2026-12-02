"use server";

import { callStrapi } from "@/lib/api";
import { text } from "@/lib/form";

export type ResetRequestState = {
  sent?: boolean;
  error?: "tooMany" | "network";
};

export async function requestReset(
  _previous: ResetRequestState,
  form: FormData,
): Promise<ResetRequestState> {
  const email = text(form, "email").toLowerCase().slice(0, 120);
  const result = await callStrapi("auth/forgot-password", { body: { email } });
  if (!result.ok && result.status === 429) return { error: "tooMany" };
  if (!result.ok && result.status === 0) return { error: "network" };
  // Same answer whether or not the account exists, or the email could be sent.
  return { sent: true };
}

export type ResetState = {
  done?: boolean;
  error?: "invalid" | "short" | "tooMany" | "network";
};

export async function resetPassword(
  _previous: ResetState,
  form: FormData,
): Promise<ResetState> {
  const code = text(form, "code");
  const password = String(form.get("password") ?? "");
  if (password.length < 10 || Buffer.byteLength(password) > 72) {
    return { error: "short" };
  }
  if (!code) return { error: "invalid" };
  const result = await callStrapi("auth/reset-password", {
    body: { code, password, passwordConfirmation: password },
  });
  if (result.ok) return { done: true };
  if (result.status === 429) return { error: "tooMany" };
  return { error: result.status === 400 ? "invalid" : "network" };
}
