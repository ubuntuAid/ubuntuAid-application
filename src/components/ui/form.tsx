import type { ComponentProps } from "react";
import { HONEYPOT } from "@/lib/form";
import { inputClass, primaryClass, secondaryClass } from "./styles";

export { inputClass, primaryClass, secondaryClass };

export function Field({
  label,
  hint,
  ...props
}: ComponentProps<"input"> & { label: string; hint?: string; name: string }) {
  return (
    <div className="mt-4">
      <label htmlFor={props.name} className="font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${props.name}-hint`} className="text-sm text-neutral-700">
          {hint}
        </p>
      )}
      <input
        id={props.name}
        aria-describedby={hint ? `${props.name}-hint` : undefined}
        className={inputClass}
        {...props}
      />
    </div>
  );
}

function Labelled({
  label,
  hint,
  name,
  children,
}: {
  label: string;
  hint?: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-neutral-700">
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}

export function TextArea({
  label,
  hint,
  ...props
}: ComponentProps<"textarea"> & {
  label: string;
  hint?: string;
  name: string;
}) {
  return (
    <Labelled label={label} hint={hint} name={props.name}>
      <textarea
        id={props.name}
        aria-describedby={hint ? `${props.name}-hint` : undefined}
        rows={4}
        dir="auto"
        className={inputClass}
        {...props}
      />
    </Labelled>
  );
}

export function Select({
  label,
  children,
  ...props
}: ComponentProps<"select"> & { label: string; name: string }) {
  return (
    <Labelled label={label} name={props.name}>
      <select id={props.name} className={inputClass} {...props}>
        {children}
      </select>
    </Labelled>
  );
}

export function Choice({
  label,
  tile = false,
  ...props
}: ComponentProps<"input"> & { label: string; tile?: boolean }) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-start gap-3 py-2.5 ${tile ? "rounded-md border border-neutral-300 px-3 has-checked:border-brand-blue has-checked:bg-brand-blue/5" : ""}`}
    >
      <input className="mt-1 size-5 shrink-0" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function ErrorMessage({ children }: { children?: string }) {
  return children ? (
    <p
      role="alert"
      className="rounded-md mt-4 border border-red-700 bg-red-50 p-3 text-red-800"
    >
      {children}
    </p>
  ) : null;
}

export function Honeypot() {
  return (
    <div aria-hidden="true" className="hidden">
      <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
    </div>
  );
}
