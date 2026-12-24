"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { inPhone } from "./engine";

const versions = [
  ["a", "Soft festive"],
  ["b", "Rich celebration"],
  ["c", "Royal evening"],
] as const;
type Key = (typeof versions)[number][0];

/** Where each version was left. The phone view keeps its own places. */
const spot = (v: Key) => `dp-place-${v}${inPhone() ? "-phone" : ""}`;

/** Shows one version at a time, full width. The address keeps the choice. */
export function Switcher(props: Record<Key, ReactNode>) {
  const [v, setV] = useState<Key | null>(null);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      setV(h === "b" || h === "c" ? h : "a");
    };
    document.documentElement.toggleAttribute("data-phone", inPhone());
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  // A version only appears once the page is running, so the browser cannot put a
  // refreshed page back where it was. This does.
  const back = useRef(true);
  useLayoutEffect(() => {
    if (!v || !back.current) return;
    back.current = false;
    const how = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
    const y = sessionStorage.getItem(spot(v));
    if (y && (how === "reload" || how === "back_forward")) scrollTo({ top: Number(y), behavior: "instant" });
  }, [v]);
  useEffect(() => {
    const keep = () => v && sessionStorage.setItem(spot(v), String(Math.round(scrollY)));
    addEventListener("pagehide", keep);
    return () => removeEventListener("pagehide", keep);
  }, [v]);

  const pick = (k: Key) => {
    history.replaceState(null, "", `#${k}`);
    scrollTo({ top: 0, behavior: "instant" });
    setV(k);
  };

  return (
    <main>
      <h1 className="sr-only">Compare three designs</h1>
      {/* Links are switched off here: their pages do not exist yet */}
      <div key={v} onClickCapture={(e) => (e.target as Element).closest("a") && e.preventDefault()}>
        {v && props[v]}
      </div>
      <div role="group" aria-label="Design version" className="dp-switch">
        {versions.map(([k, name]) => (
          <button key={k} type="button" aria-pressed={v === k} onClick={() => pick(k)}>
            {k.toUpperCase()}
            <span>. {name}</span>
          </button>
        ))}
        <Link href="/design-preview/phones">Phone view</Link>
      </div>
    </main>
  );
}
