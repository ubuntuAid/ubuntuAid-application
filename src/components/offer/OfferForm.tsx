"use client";

import { useActionState } from "react";
import { registerProvider, type OfferState } from "@/actions/offer-aid";
import {
  Choice,
  ErrorMessage,
  Field,
  Honeypot,
  inputClass,
  primaryClass,
} from "@/components/ui/form";
import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/en.json";

type Props = {
  locale: Locale;
  areas: { documentId: string; name: string }[];
  languages: { code: string; name: string }[];
  t: (typeof messages)["offer"];
};

const initial: OfferState = { attempt: 0, fields: [], values: {} };

export function OfferForm({ locale, areas, languages, t }: Props) {
  const [state, action, pending] = useActionState(registerProvider, initial);
  const value = (name: string) => (state.values[name] as string) ?? "";
  const picked = (name: string, item: string) =>
    (state.values[name] as string[] | undefined)?.includes(item) ?? false;
  const invalid = (name: string) => state.fields.includes(name) || undefined;
  const wrong = state.fields
    .map((field) => t.fields[field as keyof typeof t.fields])
    .filter(Boolean)
    .join(", ");

  return (
    <form action={action} className="mt-4">
      <input type="hidden" name="locale" value={locale} />
      <Honeypot />
      <ErrorMessage>
        {state.error && `${t.errors[state.error]}${wrong ? ` ${wrong}` : ""}`}
      </ErrorMessage>

      {/* Two columns on wide screens; the order stays the same on phones. */}
      <div key={state.attempt} className="grid items-start gap-x-12 lg:grid-cols-2">
        <div>
        <section className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0">
          <h2 className="text-xl font-bold">{t.sections.you}</h2>
          <Field
            name="name"
            label={t.fields.name}
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            defaultValue={value("name")}
            aria-invalid={invalid("name")}
          />
          <label htmlFor="type" className="mt-4 block font-bold">
            {t.fields.type}
          </label>
          <select
            id="type"
            name="type"
            defaultValue={value("type") || "lawyer"}
            className={inputClass}
          >
            {(["lawyer", "paralegal", "organisation"] as const).map((type) => (
              <option key={type} value={type}>
                {t.types[type]}
              </option>
            ))}
          </select>
        </section>
        <section className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0">
          <h2 className="text-xl font-bold">{t.sections.work}</h2>
          <fieldset className="mt-4">
            <legend className="mb-2 font-bold">{t.fields.practiceAreas}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {areas.map((area) => (
                <Choice
                  key={area.documentId}
                  type="checkbox"
                  tile
                  name="practiceAreas"
                  value={area.documentId}
                  defaultChecked={picked("practiceAreas", area.documentId)}
                  label={area.name}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="mb-2 font-bold">{t.fields.languages}</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {languages.map((language) => (
                <Choice
                  key={language.code}
                  type="checkbox"
                  tile
                  name="languages"
                  value={language.code}
                  defaultChecked={picked("languages", language.code)}
                  label={language.name}
                />
              ))}
            </div>
          </fieldset>
          <div className="mt-4">
            <Choice
              type="checkbox"
              name="acceptsProBono"
              value="yes"
              defaultChecked={value("acceptsProBono") === "yes"}
              label={t.fields.acceptsProBono}
            />
          </div>
          <Field
            name="barNumber"
            label={t.fields.barNumber}
            hint={t.hints.barNumber}
            maxLength={60}
            dir="ltr"
            defaultValue={value("barNumber")}
          />
          <label htmlFor="bio" className="mt-4 block font-bold">
            {t.fields.bio}
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            maxLength={600}
            dir="auto"
            defaultValue={value("bio")}
            className={inputClass}
          />
        </section>
        </div>
        <div className="max-lg:border-t max-lg:border-neutral-200 max-lg:pt-8">
        <section className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0">
          <h2 className="text-xl font-bold">{t.sections.where}</h2>
          <div className="grid items-start gap-x-4 sm:grid-cols-2">
            <div>
              <Field
                name="district"
                label={t.fields.district}
                required
                minLength={2}
                maxLength={80}
                defaultValue={value("district")}
                aria-invalid={invalid("district")}
              />
            </div>
            <div>
              <label htmlFor="country" className="mt-4 block font-bold">
                {t.fields.country}
              </label>
              <select
                id="country"
                name="country"
                defaultValue={value("country") || "UG"}
                className={inputClass}
              >
                <option value="UG">{t.countries.UG}</option>
                <option value="KE">{t.countries.KE}</option>
              </select>
            </div>
          </div>
        </section>
        <section className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0">
          <h2 className="text-xl font-bold">{t.sections.account}</h2>
          <Field
            name="phone"
            type="tel"
            label={t.fields.phone}
            hint={t.hints.phone}
            required
            autoComplete="tel"
            dir="ltr"
            defaultValue={value("phone")}
            aria-invalid={invalid("phone")}
          />
          <Field
            name="email"
            type="email"
            label={t.fields.email}
            hint={t.hints.email}
            required
            autoComplete="email"
            dir="ltr"
            defaultValue={value("email")}
            aria-invalid={invalid("email")}
          />
          <Field
            name="password"
            type="password"
            label={t.fields.password}
            hint={t.hints.password}
            required
            minLength={10}
            maxLength={72}
            autoComplete="new-password"
            dir="ltr"
            aria-invalid={invalid("password")}
          />
        </section>
        <div className="border-t border-neutral-200 pt-6">
          <Choice
            type="checkbox"
            name="consentToChecks"
            value="yes"
            required
            label={t.consent}
          />
        </div>
          <button
        type="submit"
        disabled={pending}
        className={`mt-6 w-full ${primaryClass}`}
      >
        {pending ? t.wait : t.send}
      </button>
        </div>
      </div>
    </form>
  );
}
