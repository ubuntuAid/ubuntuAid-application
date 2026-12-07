"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "@/actions/auth";
import { ErrorMessage, Field, primaryClass } from "@/components/ui/form";
import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/en.json";

const initial: LoginState = { attempt: 0, email: "" };

type Props = { locale: Locale; t: (typeof messages)["login"] };

export function LoginForm({ locale, t }: Props) {
  const [state, action, pending] = useActionState(signIn, initial);
  return (
    <form action={action}>
      <input type="hidden" name="locale" value={locale} />
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>
      <div key={state.attempt}>
        <Field
          name="email"
          type="email"
          label={t.email}
          required
          autoComplete="username"
          dir="ltr"
          defaultValue={state.email}
        />
        <Field
          name="password"
          type="password"
          label={t.password}
          required
          autoComplete="current-password"
          dir="ltr"
        />
      </div>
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
