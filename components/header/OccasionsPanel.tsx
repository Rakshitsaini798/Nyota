/* eslint-disable @next/next/no-img-element -- six small pictures, already cut to size */
import Link from "next/link";
import { useState } from "react";
import { occasions } from "@/content/occasions";
import { type Box, useGlide } from "./useGlide";

const tile = ([l, t]: Box) => [`translate(${l}px, ${t}px)`];

/** Opens from "Occasions": all six, each with a small crop of its homepage picture. Its own highlight glides between them. */
export function OccasionsPanel({ open, path, onGo }: { open: boolean; path: string; onGo: () => void }) {
  const [over, setOver] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const here = occasions.find((o) => path === `/occasions/${o.slug}`)?.slug ?? null;
  const active = over ?? focus ?? here;
  const { box, shape } = useGlide(active, tile);
  return (
    <div id="occasions-panel" className="panel" data-open={open ? "" : undefined}>
      <div ref={box} className="panel-tiles" onPointerLeave={() => setOver(null)}>
        <span ref={shape} className="panel-shape" data-on={active ? "" : undefined} aria-hidden="true">
          <i />
        </span>
        <ul role="list">
          {occasions.map((o) => (
            <li
              key={o.slug}
              data-option={o.slug}
              onPointerEnter={(e) => e.pointerType !== "touch" && setOver(o.slug)}
              onFocus={(e) => setFocus(e.target.matches(":focus-visible") ? o.slug : null)}
              onBlur={() => setFocus(null)}
            >
              <Link href={`/occasions/${o.slug}`} aria-current={o.slug === here ? "page" : undefined} onNavigate={onGo}>
                <img src={`/occasion-crops/${o.slug}.webp`} width={480} height={320} alt="" loading="lazy" decoding="async" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Link href="/occasions" className="panel-all" aria-current={path === "/occasions" ? "page" : undefined} onNavigate={onGo}>
        See all six occasions
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M1 6H16.5M11.8 1.2L16.6 6L11.8 10.8" />
        </svg>
      </Link>
    </div>
  );
}
