"use client";

import Link from "next/link";
import { type CSSProperties, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

/** Without an address a leaf opens like the others, but leads nowhere yet. */
type Leaf = { key: string; href?: string; name: string; line: string; scene: ReactNode };

/** How long the mouse has to stay on a leaf before it opens, so a quick sweep does not open them all. */
const REST = 90;

/**
 * The leaves of one folded card. One lies open; pointing at another opens it
 * and folds the first. On phones and touch screens the CSS lays them out flat,
 * and none of this is used.
 */
export function Fold({ leaves }: { leaves: Leaf[] }) {
  const [open, setOpen] = useState(0);
  const over = useRef(-1);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const point = (e: PointerEvent) => {
    // Only a mouse that really moved: not a tap, and not the page scrolling under it
    if (e.pointerType !== "mouse" || !(e.movementX || e.movementY)) return;
    const li = (e.target as Element).closest("li");
    const i = li ? [...li.parentElement!.children].indexOf(li) : -1;
    if (i === over.current) return;
    over.current = i;
    clearTimeout(timer.current);
    if (i >= 0) timer.current = window.setTimeout(setOpen, REST, i);
  };
  const leave = () => {
    over.current = -1;
    clearTimeout(timer.current);
  };

  // Folds alternate near and far, starting flat on both sides of the open leaf
  const far = (seam: number) => (seam <= open ? open - seam : seam - open - 1) % 2;

  return (
    <ul className="leaves" style={{ "--cols": leaves.map((_, i) => `var(--${i === open ? "wide" : "narrow"})`).join(" ") } as CSSProperties} onPointerMove={point} onPointerLeave={leave}>
      {leaves.map(({ key, href, name, line, scene }, i) => {
        const unfold = () => {
          clearTimeout(timer.current);
          setOpen(i);
        };
        const inside = (
          <span className="leaf-edge">
            <span className="leaf-gold">
              <span className="leaf-in">
                <svg className="leaf-scene" viewBox="0 0 720 500" fill="none" aria-hidden="true">
                  {scene}
                </svg>
              </span>
              <span className="leaf-short display" aria-hidden="true">
                {name}
              </span>
              <span className="leaf-words">
                <strong className="display">{name}</strong>
                <span className="leaf-line">{line}</span>
                {href && (
                  <span className="leaf-link">
                    Explore <span>{name.toLowerCase()}</span>
                  </span>
                )}
              </span>
            </span>
          </span>
        );
        return (
          <li key={key} className={`leaf leaf-${key} tone-${key}`} data-open={i === open || undefined} style={{ "--l": far(i), "--r": far(i + 1) } as CSSProperties}>
            {href ? (
              <Link href={href} onFocus={unfold}>
                {inside}
              </Link>
            ) : (
              // It can be reached with the keyboard too, so that it opens like its neighbours
              <div className="leaf-still" role="group" aria-label={name} tabIndex={0} onFocus={unfold}>
                {inside}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
