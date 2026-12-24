"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { all, move, num, trace } from "../engine";
import { back, clamp, seg } from "../geom";

/** One long stem that grows through the page as it is read. */
export function Vine({ children }: { children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const parts = [...svg.querySelectorAll<SVGGElement>("[data-seg]")].map((el) => ({
      el,
      line: all(el, "stem")[0],
      leaves: all(el, "leaf").map((l) => ({ l, at: num(l, "at") })),
      now: -1,
    }));
    let raf = 0;
    const draw = () => {
      raf = 0;
      const h = innerHeight;
      for (const s of parts) {
        const r = s.el.getBoundingClientRect();
        // It only ever grows; scrolling back does not undo it
        const v = still.matches ? 1 : Math.max(s.now, clamp((h * 0.86 - r.top) / r.height));
        if (v === s.now || (v < 1 && v - s.now < 0.002)) continue;
        s.now = v;
        trace(s.line, v);
        s.leaves.forEach(({ l, at }) => move(l, 0, 0, 0, Math.max(0.001, back(seg(v, at, at + 0.14), 2))));
      }
    };
    const ask = () => (raf ||= requestAnimationFrame(draw));
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 100 236" fill="none" aria-hidden="true" className="a-vine">
      {children}
    </svg>
  );
}
