"use client";

import { useEffect, useState, type ReactNode } from "react";

const versions = [
  ["a", "Soft festive"],
  ["b", "Rich celebration"],
  ["c", "Royal evening"],
] as const;
type Key = (typeof versions)[number][0];

/** Shows one version at a time, full width. The address keeps the choice. */
export function Switcher(props: Record<Key, ReactNode>) {
  const [v, setV] = useState<Key | null>(null);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      setV(h === "b" || h === "c" ? h : "a");
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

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
      </div>
    </main>
  );
}
