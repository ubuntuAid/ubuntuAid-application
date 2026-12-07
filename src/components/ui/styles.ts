/**
 * The site's look, in one place. See "Navigation & design" in CLAUDE.md.
 * Tap targets are at least 44px (`min-h-11`).
 */
export const container = "mx-auto w-full max-w-[1100px] px-5";
/** A page with one task: a form or a short text. */
export const narrow = "mx-auto w-full max-w-xl px-5 py-10 sm:py-16";
export const wide = `${container} py-10 sm:py-16`;

export const h1 = "text-3xl font-bold tracking-tight sm:text-4xl";
export const h2 = "text-2xl font-bold tracking-tight sm:text-3xl";
export const lead = "mt-3 text-lg text-neutral-700";

export const card = "rounded-md border border-neutral-200 p-5 shadow-xs";

const button =
  "rounded-md button-motion inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 font-bold disabled:opacity-60";
export const primaryClass = `${button} bg-brand-blue text-white hover:brightness-90`;
export const secondaryClass = `${button} border border-brand-blue text-brand-blue hover:bg-neutral-50`;
export const accentClass = `${button} bg-brand-green-dark text-white hover:brightness-90`;

export const textLink =
  "inline-flex min-h-11 items-center gap-1 text-brand-blue underline underline-offset-4";

export const inputClass =
  "rounded-md mt-1 block min-h-12 w-full border border-neutral-500 bg-white px-3 py-3 text-base";
