"use client";

import { useEffect } from "react";

/** The pause between two pieces of one section. A piece can ask for its own with data-step. */
const STEP = 110;

/**
 * Lets everything marked data-rise fade in and rise, once, when enough of it is on screen
 * for the movement to be seen.
 *
 * The page arrives with all of it visible. Only pieces still below the window are
 * hidden, and only here, so without JavaScript or with reduced motion nothing is.
 * The movement itself is in home.css and, for the other pages, in pages.css.
 */
export function Rise() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Coming back to a page: what has already played stays as it is
    const pieces = [...document.querySelectorAll<HTMLElement>('[data-rise=""], [data-rise="wait"]')].filter((el) => el.getClientRects().length);
    for (const el of pieces) el.dataset.rise = el.getBoundingClientRect().top > innerHeight ? "wait" : "now";
    let waiting = pieces.filter((el) => el.dataset.rise === "wait");
    let [y, t] = [scrollY, performance.now()];
    let rest: ReturnType<typeof setTimeout>;
    /** When the last piece of each section started, so the next one follows it. */
    const last = new Map<Element, number>();

    const check = (still?: boolean) => {
      const time = performance.now();
      const far = Math.abs(scrollY - y);
      // A jump, or a scroll faster than five pixels a millisecond: there is no time to watch anything
      const quick = far > innerHeight * 0.3 || far > 5 * Math.min(time - t, 100);
      [y, t] = [scrollY, time];

      const held = new Set<Element>();
      // A filtered list may have taken some pieces away
      waiting = waiting.filter((el) => el.dataset.rise === "wait" && el.isConnected);
      const pieces = waiting.map((el) => ({ el, box: el.getBoundingClientRect() }));
      // Reading order: from the top, then from the left
      pieces.sort(({ box: a }, { box: b }) => (Math.abs(a.top - b.top) > 40 ? a.top - b.top : a.left - b.left));
      for (const { el, box } of pieces) {
        const section = el.closest("section")!;
        const shown = innerHeight - box.top;
        if (quick) {
          // Including what the next few frames will bring in, so nothing is ever blank
          if (shown > -3 * far) el.dataset.rise = "now";
          continue;
        }
        // A fifth of it (of the window, if it is taller than that), or a short piece whole. Once the page is at rest, anything that shows will do
        const enough = still ? shown > 24 : shown > Math.max(Math.min(box.height, innerHeight) * 0.2, Math.min(box.height, 90));
        if (!enough || held.has(section)) {
          held.add(section);
          continue;
        }
        const start = Math.max(time, (last.get(section) ?? 0) + Number(el.dataset.step ?? STEP));
        last.set(section, start);
        el.style.setProperty("--wait", `${Math.round(start - time)}ms`);
        el.dataset.rise = "go";
      }
      waiting = waiting.filter((el) => el.dataset.rise === "wait");
      if (!waiting.length) stop();
    };
    const move = () => {
      check();
      clearTimeout(rest);
      rest = setTimeout(check, 140, true);
    };
    const stop = () => {
      clearTimeout(rest);
      removeEventListener("scroll", move);
      removeEventListener("resize", move);
    };
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    return stop;
  }, []);
  return null;
}
