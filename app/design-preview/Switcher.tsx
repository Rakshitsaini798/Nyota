"use client";

import { useEffect, useState, type ReactNode } from "react";

const versions = [
  ["a", "Soft festive", "Mostly white and blush, with colourful illustrations"],
  ["b", "Rich celebration", "Strong coloured bands and larger artwork"],
  ["c", "Royal evening", "Plum and rosewood lead, with marigold"],
] as const;
type Key = (typeof versions)[number][0];

/** Swaps the three versions in place, so the same spot can be compared. */
export function Switcher(props: Record<Key, ReactNode>) {
  const [v, setV] = useState<Key>("a");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      if (h === "a" || h === "b" || h === "c") setV(h);
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const pick = (k: Key) => {
    setV(k);
    history.replaceState(null, "", `#${k}`);
  };

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
          <h1 className="sr-only">Compare three designs</h1>
          <div role="group" aria-label="Design version" className="flex w-full gap-2 sm:w-auto">
            {versions.map(([k, name]) => (
              <button
                key={k}
                type="button"
                aria-pressed={v === k}
                onClick={() => pick(k)}
                className="press min-h-11 flex-1 rounded-full border border-line px-3 text-[14px] font-semibold text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white sm:flex-none sm:px-5"
              >
                {k.toUpperCase()}
                <span className="max-sm:sr-only">. {name}</span>
              </button>
            ))}
          </div>
          <p className="flex-1 text-[14px]">
            <span className="font-semibold text-ink sm:hidden">{versions.find(([k]) => k === v)![1]}. </span>
            {versions.find(([k]) => k === v)![2]}
          </p>
          <button type="button" className="btn btn-secondary max-sm:hidden" onClick={() => setRun((n) => n + 1)}>
            Replay opening
          </button>
        </div>
      </div>
      {/* Links are switched off here: their pages do not exist yet */}
      <div key={`${v}${run}`} onClickCapture={(e) => (e.target as Element).closest("a") && e.preventDefault()}>
        {props[v]}
      </div>
    </>
  );
}
