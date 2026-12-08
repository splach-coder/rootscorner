"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type RugTab = { key: string; label: string; content: ReactNode };

/**
 * The tabs under the order bar of a rug page — benirugs.com's row of
 * Lead time / Variations / Returns / Care (client, Dec: "the client must be
 * able to read the details and the characteristics, and see the estimated
 * delivery time straight away"). The first tab is open on arrival, so the
 * lead time is on screen with the Add to cart bar and costs no click.
 *
 * Standard tablist: arrows, Home and End move between tabs; only the active
 * panel is in the tab order.
 */
export default function RugTabs({ tabs, label }: { tabs: RugTab[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function go(i: number) {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(tabs.length - 1); }
  }

  return (
    <div className="rug-tabs">
      <div className="rug-tablist" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-t-${t.key}`}
            aria-selected={i === active}
            aria-controls={`${id}-p-${t.key}`}
            tabIndex={i === active ? 0 : -1}
            className="label rug-tab"
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${id}-p-${t.key}`}
          aria-labelledby={`${id}-t-${t.key}`}
          hidden={i !== active}
          className="rug-tabpanel"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
