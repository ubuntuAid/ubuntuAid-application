import type { ComponentProps } from "react";
import { HONEYPOT } from "@/lib/form";

export const inputClass =
  "mt-1 block w-full rounded border border-neutral-500 bg-white px-3 py-3 text-base";
export const primaryClass =
  "rounded bg-brand-blue px-6 py-3 font-bold text-white disabled:opacity-60";
export const secondaryClass =
  "rounded border border-brand-blue px-6 py-3 font-bold text-brand-blue disabled:opacity-60";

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

export function Choice({
  label,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 py-2">
      <input className="mt-1 size-5 shrink-0" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function ErrorMessage({ children }: { children?: string }) {
  return children ? (
    <p
      role="alert"
      className="mt-4 rounded border border-red-700 bg-red-50 p-3 text-red-800"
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
