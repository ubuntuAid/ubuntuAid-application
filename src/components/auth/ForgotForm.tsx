"use client";

import { useActionState } from "react";
import { requestReset, type ResetRequestState } from "@/actions/password";
import { ErrorMessage, Field, primaryClass } from "@/components/ui/form";
import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/en.json";

const initial: ResetRequestState = {};

type Props = { locale: Locale; t: (typeof messages)["forgot"] };

export function ForgotForm({ locale, t }: Props) {
  const [state, action, pending] = useActionState(requestReset, initial);
  if (state.sent) {
    return (
      <p role="status" className="mt-6">
        {t.sent}
      </p>
    );
  }
  return (
    <form action={action}>
      <input type="hidden" name="locale" value={locale} />
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>
      <Field
        name="email"
        type="email"
        label={t.email}
        required
        autoComplete="username"
        dir="ltr"
      />
      <button
        type="submit"
        disabled={pending}
        className={`mt-6 ${primaryClass}`}
      >
        {pending ? t.wait : t.send}
      </button>
    </form>
  );
}
