"use client";

import { useEffect } from "react";

/**
 * Lets everything marked data-rise fade in and rise a little, once, as it comes into view.
 *
 * The page arrives with all of it visible. Only pieces still below the window are
 * hidden, and only here, so without JavaScript or with reduced motion nothing is.
 * The movement itself is in home.css.
 */
export function Rise() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let waiting = [...document.querySelectorAll<HTMLElement>("[data-rise]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    for (const el of waiting) el.dataset.rise = "wait";
    let [y, t] = [scrollY, performance.now()];

    const check = () => {
      const [far, time] = [Math.abs(scrollY - y), performance.now() - t];
      [y, t] = [scrollY, performance.now()];
      // A jump, or a scroll faster than 1.5px a millisecond: show it at once, there is no time for a fade
      const quick = far > innerHeight * 0.3 || far > 1.5 * time;
      waiting = waiting.filter((el) => {
        const { top } = el.getBoundingClientRect();
        if (top > innerHeight + 60) return true;
        el.dataset.rise = quick || top < innerHeight * 0.6 ? "now" : "go";
        return false;
      });
      if (!waiting.length) stop();
    };
    const stop = () => {
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
    };
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return stop;
  }, []);
  return null;
}
