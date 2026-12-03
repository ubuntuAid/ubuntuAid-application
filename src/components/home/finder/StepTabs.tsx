"use client";

import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

type Step = { title: string; text: string; art: ReactNode };

const ADVANCE_MS = 5000;

/** Whether a media query matches; false while rendering on the server. */
function useMedia(query: string) {
  return useSyncExternalStore(
    (changed) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", changed);
      return () => list.removeEventListener("change", changed);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Tabs beside a picture; an accordion under 768px. Moves on by itself until
 * the visitor picks a step, and waits while pointed at or focused.
 */
export function StepTabs({ label, steps }: { label: string; steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const accordion = useMedia("(max-width: 767px)");
  const still = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const running = inView && !still && !chosen && !hovered && !focused;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % steps.length),
      ADVANCE_MS,
    );
    return () => clearTimeout(timer);
  }, [running, active, steps.length]);

  const choose = (index: number) => {
    setChosen(true);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const last = steps.length - 1;
    const next = active === last ? 0 : active + 1;
    const previous = active === 0 ? last : active - 1;
    const to = {
      ArrowDown: next,
      ArrowUp: previous,
      ArrowRight: rtl ? previous : next,
      ArrowLeft: rtl ? next : previous,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(to);
    event.currentTarget
      .querySelectorAll<HTMLElement>("[data-step]")
      [to]?.focus();
  };

  const button = (step: Step, i: number) => (
    <button
      type="button"
      data-step
      id={`finder-tab-${i}`}
      {...(accordion
        ? { "aria-expanded": i === active }
        : {
            role: "tab",
            "aria-selected": i === active,
            tabIndex: i === active ? 0 : -1,
          })}
      aria-controls={`finder-panel-${i}`}
      aria-labelledby={`finder-title-${i}`}
      aria-describedby={`finder-text-${i}`}
      onClick={() => choose(i)}
      className={`flex w-full cursor-pointer gap-4 border-s-4 p-4 text-start ${i === active ? "border-brand-blue text-neutral-900" : "border-neutral-200 text-neutral-600"}`}
    >
      <span className="text-xl font-bold text-brand-blue">{i + 1}</span>
      <span>
        <span id={`finder-title-${i}`} className="block text-lg font-bold">
          {step.title}
        </span>
        <span id={`finder-text-${i}`} className="mt-1 block">
          {step.text}
        </span>
      </span>
    </button>
  );

  const panel = (step: Step, i: number) => (
    <div
      key={i}
      id={`finder-panel-${i}`}
      role={accordion ? "region" : "tabpanel"}
      aria-labelledby={`finder-tab-${i}`}
      hidden={i !== active}
      className="rounded-[2rem] bg-brand-blue/10 p-4 sm:p-8"
    >
      <div aria-hidden="true" className="flex min-h-80 items-center">
        {step.art}
      </div>
    </div>
  );

  return (
    <div
      ref={root}
      data-paused={!inView}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="finder mt-8 grid items-center gap-8 md:grid-cols-2"
    >
      {accordion ? (
        <div onKeyDown={onKeyDown} className="grid gap-2">
          {steps.map((step, i) => (
            <div key={i}>
              <h3>{button(step, i)}</h3>
              {panel(step, i)}
            </div>
          ))}
        </div>
      ) : (
        <>
          <div
            role="tablist"
            aria-label={label}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="grid gap-2"
          >
            {steps.map((step, i) => (
              <div key={i} role="presentation">
                {button(step, i)}
              </div>
            ))}
          </div>
          <div>{steps.map(panel)}</div>
        </>
      )}
    </div>
  );
}
