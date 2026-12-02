"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";

/** A <details> menu works without JavaScript; this closes it after a move. */
export function useCloseOnNavigate() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return { ref, pathname };
}
