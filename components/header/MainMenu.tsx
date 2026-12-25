"use client";

import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { OccasionsPanel } from "./OccasionsPanel";
import { isCurrent, pages } from "./pages";
import { type Box, useGlide } from "./useGlide";

/** The rounded shape is two round ends and a middle that stretches between them, so its corners never bend. */
const RADIUS = 20;
const pill = ([l, t, r]: Box) => [`translate(${l}px, ${t}px)`, `translate(${l + RADIUS}px, ${t}px) scaleX(${Math.max(0, r - l - 2 * RADIUS) / 100})`, `translate(${r - 2 * RADIUS}px, ${t}px)`];

/** The menu on computers. One soft shape sits behind the current page, and glides to whatever is pointed at. */
export function MainMenu({ path }: { path: string }) {
  const [over, setOver] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [going, setGoing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  /** Opened by a click, so it stays until it is closed on purpose. */
  const kept = useRef(false);
  const timer = useRef(0);
  const down = useRef(false);

  // The page that was clicked is open now
  const [seen, setSeen] = useState(path);
  if (seen !== path) {
    setSeen(path);
    setGoing(null);
    setOpen(false);
  }

  const here = pages.find((p) => isCurrent(p.href, path))?.name ?? null;
  const active = over ?? focus ?? (open ? "Occasions" : null) ?? going ?? here;
  const { box, shape } = useGlide(active, pill);

  const later = (what: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(what, ms);
  };
  const show = (yes: boolean, keep = false) => {
    clearTimeout(timer.current);
    kept.current = yes && keep;
    setOpen(yes);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const enter = (name: string) => (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (name === "Occasions") {
      setOver(name);
      // Long enough not to open when the mouse is only passing through
      if (!open) later(() => show(true), 90);
      else clearTimeout(timer.current);
      return;
    }
    const go = () => {
      setOver(name);
      show(false);
    };
    // On the way down into the open panel the mouse may brush past a neighbour
    if (open && down.current) later(go, 220);
    else go();
  };
  const leave = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    setOver(null);
    if (kept.current) clearTimeout(timer.current);
    else later(() => show(false), 140);
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!button.current?.closest("li")?.contains(e.target as Node)) show(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (box.current?.contains(document.activeElement)) button.current?.focus();
      show(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open, box]);

  return (
    <nav aria-label="Main" className="nav">
      <div
        ref={box}
        onPointerMove={(e) => {
          down.current = e.movementY > Math.abs(e.movementX) * 0.35;
        }}
        onPointerLeave={leave}
      >
        <span ref={shape} className="nav-shape" data-on={active ? "" : undefined} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <ul role="list">
          {pages.map(({ name, href }) => (
            <li
              key={href}
              data-option={name}
              data-active={active === name ? "" : undefined}
              onPointerEnter={enter(name)}
              // Only for the keyboard: after a click with the mouse the shape follows the mouse
              onFocus={(e) => setFocus(e.target.matches(":focus-visible") ? name : null)}
              onBlur={() => setFocus(null)}
            >
              {name === "Occasions" ? (
                <>
                  <button
                    ref={button}
                    type="button"
                    className="nav-option"
                    aria-expanded={open}
                    aria-controls="occasions-panel"
                    aria-current={isCurrent(href, path) && "true"}
                    onClick={() => show(!(open && kept.current), true)}
                    onKeyDown={(e) => {
                      if (e.key !== "ArrowDown") return;
                      e.preventDefault();
                      show(true, true);
                      // Once the panel can take the keyboard
                      requestAnimationFrame(() => requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("#occasions-panel a")?.focus()));
                    }}
                  >
                    {name}
                    <svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 1L4.5 4.6L8 1" />
                    </svg>
                  </button>
                  <OccasionsPanel
                    open={open}
                    path={path}
                    onGo={() => {
                      setGoing(name);
                      show(false);
                    }}
                  />
                </>
              ) : (
                <Link href={href} className="nav-option" aria-current={isCurrent(href, path)} onNavigate={() => setGoing(name)}>
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
