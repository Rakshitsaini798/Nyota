"use client";

import { useId, useRef, useState } from "react";
import { isoOf, partsOfDay } from "./days";

const week = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthName = (y: number, m: number) => new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, m));
const inWords = (iso: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeZone: "UTC" }).format(Date.parse(iso));

/**
 * One month at a time. The arrow keys move by a day or a week, Page Up and Page Down by a month,
 * and only one day at a time can be reached with Tab. Days that have passed are quieter, but can be chosen:
 * the customer is told about it (adviceOn in draft.ts), and never held up.
 */
export function Calendar({ value, today, onPick }: { value: string; today: string; onPick: (iso: string) => void }) {
  const [early, last] = [`${+today.slice(0, 4) - 1}-01-01`, `${+today.slice(0, 4) + 5}-12-31`];
  const start = value >= early && value <= last ? value : today;
  /** The day that Tab reaches. Its month is the one that is shown. */
  const [at, setAt] = useState(start);
  // A day that was typed turns the page to its month
  const [known, setKnown] = useState(value);
  if (known !== value) {
    setKnown(value);
    setAt(start);
  }
  const [y, month] = partsOfDay(at);
  const m = month - 1;
  const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
  const length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const grid = useRef<HTMLDivElement>(null);
  const title = useId();

  const go = (iso: string, focus = false) => {
    const to = iso < early ? early : iso > last ? last : iso;
    setAt(to);
    if (focus) requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus());
  };
  /** The same day in another month, or its last one. */
  const turn = (by: number, focus = false) => go(isoOf(y, m + by, Math.min(partsOfDay(at)[2], new Date(Date.UTC(y, m + by + 1, 0)).getUTCDate())), focus);
  const move = (by: number) => go(isoOf(y, m, partsOfDay(at)[2] + by), true);
  const keys: Record<string, () => void> = {
    ArrowLeft: () => move(-1),
    ArrowRight: () => move(1),
    ArrowUp: () => move(-7),
    ArrowDown: () => move(7),
    PageUp: () => turn(-1, true),
    PageDown: () => turn(1, true),
    Home: () => go(isoOf(y, m, 1), true),
    End: () => go(isoOf(y, m, length), true),
  };
  const turner = (by: number, label: string, off: boolean) => (
    <button type="button" className="press" aria-label={label} disabled={off} onClick={() => turn(by)}>
      <svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={by < 0 ? "M7.5 1.5L1.5 7.5L7.5 13.5" : "M1.5 1.5L7.5 7.5L1.5 13.5"} />
      </svg>
    </button>
  );
  return (
    <div className="calendar" role="group" aria-labelledby={title}>
      <div className="calendar-top">
        {turner(-1, "Earlier month", isoOf(y, m, 1) <= early)}
        <p id={title} className="display" aria-live="polite">
          {monthName(y, m)}
        </p>
        {turner(1, "Later month", isoOf(y, m + 1, 1) > last)}
      </div>
      <div className="calendar-week" aria-hidden="true">
        {week.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div
        ref={grid}
        className="calendar-days"
        onKeyDown={(e) => {
          if (!keys[e.key]) return;
          e.preventDefault();
          keys[e.key]();
        }}
      >
        {Array.from({ length }, (_, i) => {
          const iso = isoOf(y, m, i + 1);
          return (
            <button
              key={i}
              type="button"
              data-day={iso}
              data-today={iso === today ? "" : undefined}
              data-past={iso < today ? "" : undefined}
              aria-pressed={iso === value}
              aria-label={inWords(iso)}
              title={days[(first + i) % 7]}
              tabIndex={iso === at ? 0 : -1}
              style={i ? undefined : { gridColumnStart: first + 1 }}
              onClick={() => onPick(iso)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
