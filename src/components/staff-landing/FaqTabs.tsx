"use client";

import { useId, useRef, useState } from "react";

export interface FaqTab {
  label: string;
  heading: string;
  /** Already-sanitized HTML. */
  html: string;
}

/**
 * Vertical pill tabs with a single answer panel (pills wrap into rows on
 * small screens). Follows the WAI-ARIA tabs pattern: arrow keys move
 * between tabs, Home/End jump to the ends.
 */
export function FaqTabs({ tabs, headingClass }: { tabs: FaqTab[]; headingClass: string }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (tabs.length === 0) return null;
  const current = tabs[Math.min(active, tabs.length - 1)];
  const currentIndex = Math.min(active, tabs.length - 1);

  function focusTab(index: number) {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        e.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        e.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(tabs.length - 1);
        break;
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-8">
      <div
        role="tablist"
        aria-label="Frequently asked questions"
        className="flex flex-wrap gap-2 md:flex-col md:flex-nowrap md:items-stretch"
      >
        {tabs.map((tab, i) => {
          const selected = i === currentIndex;
          return (
            <button
              key={`${tab.label}-${i}`}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={
                "rounded-full px-5 py-2 text-left text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " +
                (selected
                  ? "bg-white text-[#701214] shadow-md"
                  : "text-white/90 ring-1 ring-inset ring-white/35 hover:bg-white/10 hover:text-white")
              }
            >
              {tab.label || tab.heading}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${currentIndex}`}
        tabIndex={0}
        className="rounded-3xl bg-[#E5F5FF] p-6 text-[#2B2B2B] shadow-xl sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <h3 className={`${headingClass} text-2xl font-bold tracking-tight text-[#2B2B2B] sm:text-3xl`}>
          {current.heading || current.label}
        </h3>
        <div
          className="mt-4 leading-relaxed [&_a]:font-semibold [&_a]:text-camp-red [&_a]:underline [&_a]:underline-offset-2 [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: current.html }}
        />
      </div>
    </div>
  );
}
