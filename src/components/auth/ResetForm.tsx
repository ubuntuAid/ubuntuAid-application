"use client";

import { useActionState } from "react";
import { resetPassword, type ResetState } from "@/actions/password";
import { ErrorMessage, Field, primaryClass } from "@/components/ui/form";
import { textLink } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import type messages from "@/messages/en.json";

const initial: ResetState = {};

type Props = { code: string; t: (typeof messages)["reset"] };

export function ResetForm({ code, t }: Props) {
  const [state, action, pending] = useActionState(resetPassword, initial);
  if (state.done) {
    return (
      <>
        <p role="status" className="mt-6">
          {t.done}
        </p>
        <Link href="/login" className={textLink}>
          {t.signIn}
        </Link>
      </>
    );
  }
  return (
    <form action={action}>
      <input type="hidden" name="code" value={code} />
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>
      <Field
        name="password"
        type="password"
        label={t.password}
        hint={t.hint}
        required
        minLength={10}
        maxLength={72}
        autoComplete="new-password"
        dir="ltr"
      />
      <button
        type="submit"
        disabled={pending}
        className={`mt-6 ${primaryClass}`}
      >
        {pending ? t.wait : t.send}
      </button>
      <p className="mt-4">
        <Link href="/forgot-password" className={textLink}>
          {t.again}
        </Link>
      </p>
    </form>
  );
}
