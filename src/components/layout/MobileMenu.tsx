"use client";

import { Menu, X } from "lucide-react";
import { primaryClass } from "@/components/ui/styles";
import { Link } from "@/i18n/navigation";
import { useCloseOnNavigate } from "./useCloseOnNavigate";

type Props = {
  label: string;
  items: { href: string; label: string }[];
  signIn: string;
};

/** Slide-out menu for small screens. */
export function MobileMenu({ label, items, signIn }: Props) {
  const { ref } = useCloseOnNavigate();
  const close = () => {
    if (ref.current) ref.current.open = false;
  };
  return (
    <details ref={ref} className="group md:hidden">
      {/* Above the panel, so the same button closes it. */}
      <summary className="relative z-50 flex size-11 cursor-pointer list-none items-center justify-center rounded-lg [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden="true" className="group-open:hidden" />
        <X aria-hidden="true" className="hidden group-open:block" />
        <span className="sr-only">{label}</span>
      </summary>
      <div
        aria-hidden="true"
        onClick={close}
        className="fixed inset-0 z-30 bg-black/40"
      />
      <div className="menu-panel fixed inset-y-0 end-0 z-40 w-72 max-w-[85vw] overflow-y-auto bg-white px-4 pt-20 pb-6 shadow-lg">
        <nav aria-label={label}>
          <ul>
            {items.map((item) => (
              <li key={item.href} className="border-b border-neutral-200">
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center text-lg font-bold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/login"
          onClick={close}
          className={`mt-6 w-full ${primaryClass}`}
        >
          {signIn}
        </Link>
      </div>
    </details>
  );
}
