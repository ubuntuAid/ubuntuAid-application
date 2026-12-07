"use client";

import { useActionState } from "react";
import { updateRequest, type UpdateState } from "@/actions/request-update";
import type { RequestStatus } from "@/actions/status";
import {
  ErrorMessage,
  Select,
  TextArea,
  primaryClass,
} from "@/components/ui/form";
import { NEXT_STATUS } from "@/lib/request-status";
import type messages from "@/messages/en.json";

const initial: UpdateState = { attempt: 0 };

export function RequestUpdateForm({
  documentId,
  status,
  providerNotes,
  t,
  statusNames,
}: {
  documentId: string;
  status: RequestStatus;
  providerNotes: string;
  t: (typeof messages)["dashboard"]["update"];
  statusNames: Record<string, string>;
}) {
  const [state, action, pending] = useActionState(updateRequest, initial);
  const next = NEXT_STATUS[status] ?? [];
  return (
    <form action={action} className="mt-4 border-t border-neutral-300 pt-2">
      <input type="hidden" name="documentId" value={documentId} />
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>
      <div key={`${status}-${state.attempt}`}>
        {next.length > 0 && (
          <Select name="status" label={t.status} defaultValue="">
            <option value="">{t.keep}</option>
            {next.map((value) => (
              <option key={value} value={value}>
                {statusNames[value]}
              </option>
            ))}
          </Select>
        )}
        <TextArea
          name="providerNotes"
          label={t.notes}
          hint={t.notesHint}
          maxLength={2000}
          defaultValue={providerNotes}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={`mt-4 ${primaryClass}`}
      >
        {pending ? t.wait : t.save}
      </button>
      {state.saved && !state.error && (
        <p role="status" className="mt-3 font-bold text-brand-green-dark">
          {t.saved}
        </p>
      )}
    </form>
  );
}
