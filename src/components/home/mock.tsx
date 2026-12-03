/** Shared pieces of the home page illustrations. Decoration only. */
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export const floating = "bg-white shadow-xl shadow-slate-800/10";

export function Phone({
  className,
  screen = "bg-white",
  children,
}: {
  className: string;
  screen?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-[2.25rem] bg-slate-800 p-2.5 shadow-2xl shadow-slate-800/20 ${className}`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] ${screen}`}
      >
        <div className="mx-auto my-2 h-1.5 w-16 shrink-0 rounded-full bg-slate-800" />
        {children}
      </div>
    </div>
  );
}

export function Initials({ name, tone }: { name: string; tone: string }) {
  return (
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-full font-bold text-slate-800 ${tone}`}
    >
      {name
        .split(" ")
        .map((word) => Array.from(word)[0])
        .join("")}
    </span>
  );
}

export function VerifiedMark({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-1 text-xs font-bold text-brand-green-dark">
      <ShieldCheck className="size-3.5" />
      {label}
    </p>
  );
}
