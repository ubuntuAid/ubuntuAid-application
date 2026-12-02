"use client";

import { card, h1, textLink } from "@/components/ui/styles";
import { useActionState, useEffect, useRef } from "react";
import { helpStep } from "@/actions/help";
import {
  Choice,
  ErrorMessage,
  Field,
  Honeypot,
  inputClass,
  primaryClass,
  secondaryClass,
} from "@/components/ui/form";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/en.json";
import { HELP_STEPS, initialHelpState, type HelpState } from "./steps";

type Props = {
  locale: Locale;
  areas: { documentId: string; name: string }[];
  t: (typeof messages)["help"];
};

export function HelpFlow({ locale, areas, t }: Props) {
  const [state, action, pending] = useActionState(helpStep, initialHelpState);
  const { step, answers, attempt } = state;
  const heading = useRef<HTMLHeadingElement>(null);

  // Tell screen readers, and scroll up, when the question changes.
  useEffect(() => {
    if (attempt) heading.current?.focus();
  }, [attempt]);

  if (step === "done") {
    return (
      <div>
        <h1 ref={heading} tabIndex={-1} className={h1}>
          {t.done.title}
        </h1>
        <p className="mt-4">{t.done.code}</p>
        <p dir="ltr" className={`my-4 text-center text-4xl font-bold ${card}`}>
          {state.referenceCode}
        </p>
        <p className="font-bold">{t.done.keep}</p>
        <p className="mt-3">{t.done.next}</p>
        <p className="mt-6">
          <Link href="/help/status" className={textLink}>
            {t.done.check}
          </Link>
        </p>
      </div>
    );
  }

  const number = HELP_STEPS.indexOf(step) + 1;
  const carried = (Object.keys(answers) as (keyof HelpState["answers"])[])
    // The field being asked for is submitted by its own input.
    .filter((name) => !isAsked(step, name));

  return (
    <form action={action}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="step" value={step} />
      {carried.map((name) => (
        <input key={name} type="hidden" name={name} value={answers[name]} />
      ))}
      <Honeypot />

      <p className="text-sm text-neutral-700">
        {t.progress
          .replace("#", String(number))
          .replace("%", String(HELP_STEPS.length))}
      </p>
      <h1 ref={heading} tabIndex={-1} className={h1}>
        {t[step].title}
      </h1>
      <ErrorMessage>{state.error && t.errors[state.error]}</ErrorMessage>

      {/* Redrawn after each submission so the returned values are shown. */}
      <div key={`${step}-${attempt}`} className="mt-3">
        {step === "issue" && (
          <fieldset>
            <legend className="sr-only">{t.issue.title}</legend>
            <div className="grid gap-2">
              {areas.map((area) => (
                <Choice
                  key={area.documentId}
                  type="radio"
                  tile
                  name="practiceArea"
                  value={area.documentId}
                  defaultChecked={answers.practiceArea === area.documentId}
                  label={area.name}
                />
              ))}
            </div>
          </fieldset>
        )}
        {step === "describe" && (
          <>
            <label htmlFor="description">{t.describe.hint}</label>
            <textarea
              id="description"
              name="description"
              rows={6}
              maxLength={2000}
              required
              dir="auto"
              defaultValue={answers.description}
              className={inputClass}
            />
          </>
        )}
        {step === "location" && (
          <Field
            name="location"
            label={t.location.label}
            hint={t.location.hint}
            maxLength={120}
            dir="auto"
            defaultValue={answers.location}
          />
        )}
        {step === "phone" && (
          <Field
            name="phone"
            type="tel"
            label={t.phone.label}
            hint={t.phone.hint}
            autoComplete="tel"
            required
            dir="ltr"
            defaultValue={answers.phone}
          />
        )}
        {step === "code" && (
          <Field
            name="code"
            label={t.code.label}
            hint={t.code.hint.replace("#", `⁦${answers.phone}⁩`)}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={8}
            dir="ltr"
          />
        )}
        {step === "consent" && (
          <>
            <p>{t.consent.text}</p>
            <Choice
              type="checkbox"
              name="consent"
              value="yes"
              label={t.consent.agree}
            />
          </>
        )}
      </div>

      {state.notice === "resent" && <p role="status">{t.code.resent}</p>}

      {/* "Next" is first so that the Enter key moves forward. */}
      <div className="mt-6 flex flex-row-reverse flex-wrap justify-between gap-3">
        <button
          type="submit"
          name="intent"
          value="next"
          disabled={pending}
          className={primaryClass}
        >
          {pending ? t.wait : step === "consent" ? t.consent.send : t.next}
        </button>
        {step !== "issue" && (
          <button
            type="submit"
            name="intent"
            value="back"
            formNoValidate
            disabled={pending}
            className={secondaryClass}
          >
            {t.back}
          </button>
        )}
      </div>
      {step === "code" && (
        <button
          type="submit"
          name="intent"
          value="resend"
          formNoValidate
          disabled={pending}
          className={`mt-4 ${textLink}`}
        >
          {t.code.resend}
        </button>
      )}
    </form>
  );
}

function isAsked(step: HelpState["step"], name: keyof HelpState["answers"]) {
  const asked = {
    issue: "practiceArea",
    describe: "description",
    location: "location",
    phone: "phone",
  } as Partial<Record<HelpState["step"], string>>;
  return asked[step] === name;
}
