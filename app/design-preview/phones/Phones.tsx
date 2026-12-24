"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const versions = [
  ["a", "A. Soft festive"],
  ["b", "B. Rich celebration"],
  ["c", "C. Royal evening"],
] as const;

/** The three designs side by side, each in a real 390 by 844 window, as a phone would show it. */
export function Phones() {
  const row = useRef<HTMLDivElement>(null);

  // The phones shrink together until all three fit the window
  useEffect(() => {
    const el = row.current!;
    const fit = () => {
      const s = Math.min(1, (innerHeight - 200) / 844, (el.clientWidth - 184) / (3 * 390));
      // Whole, even pixels, so no hairline shows at the edges of the picture
      el.style.setProperty("--w", String(Math.floor((Math.max(0.6, s) * 390) / 2) * 2));
    };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  return (
    <main className="ph">
      <header className="ph-top">
        <h1 className="display">Phone view</h1>
        <p>Scroll inside each phone.</p>
        <Link href="/design-preview" className="ph-back">
          Back to full size
        </Link>
      </header>
      <div ref={row} className="ph-row">
        {versions.map(([k, name]) => (
          <section key={k} aria-label={name} className={`ph-one ph-${k}`}>
            <div className="ph-case">
              <div className="ph-screen">
                {/* The name tells the page inside to behave as it does on a touch screen */}
                <iframe name="phone" src={`/design-preview#${k}`} title={`${name} on a phone`} width={390} height={844} />
              </div>
            </div>
            <h2 className="display">{name}</h2>
          </section>
        ))}
      </div>
    </main>
  );
}
