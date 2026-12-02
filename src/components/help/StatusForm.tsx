"use client";

import { useActionState } from "react";
import { checkStatus, type StatusState } from "@/actions/status";
import { ErrorMessage, Field, primaryClass } from "@/components/ui/form";
import type messages from "@/messages/en.json";

const initial: StatusState = { attempt: 0, referenceCode: "" };

export function StatusForm({ t }: { t: (typeof messages)["status"] }) {
  const [state, action, pending] = useActionState(checkStatus, initial);
  return (
    <form action={action}>
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>
      <div key={state.attempt}>
        <Field
          name="referenceCode"
          label={t.code}
          hint={t.codeHint}
          required
          maxLength={20}
          autoComplete="off"
          autoCapitalize="characters"
          dir="ltr"
          defaultValue={state.referenceCode}
        />
        <Field
          name="phoneLast4"
          label={t.digits}
          required
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          autoComplete="off"
          dir="ltr"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={`mt-6 ${primaryClass}`}
      >
        {pending ? t.wait : t.check}
      </button>
      {state.status && (
        <p
          role="status"
          className="mt-6 rounded-xl border-2 border-brand-blue p-4 text-lg font-bold"
        >
          <bdi>{state.referenceCode.toUpperCase()}</bdi>:{" "}
          {t.values[state.status]}
        </p>
      )}
    </form>
  );
}
