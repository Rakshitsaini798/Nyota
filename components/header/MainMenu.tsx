"use client";

import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { occasions } from "@/content/occasions";
import { OccasionsPanel } from "./OccasionsPanel";
import { isCurrent, pages } from "./pages";
import { Pill, pill } from "./Pill";
import { useGlide } from "./useGlide";

type Props = {
  path: string;
  /** Off on the Create page, where the steps take its place. */
  on: boolean;
  /** The Occasions menu. */
  open: boolean;
  setOpen: (open: boolean) => void;
};

/** The menu on computers. One soft shape sits behind the current page, and glides to whatever is pointed at. */
export function MainMenu({ path, on, open, setOpen }: Props) {
  const [over, setOver] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [going, setGoing] = useState<string | null>(null);
  /** The mouse or the keyboard has been in the menu, so the pictures of the panel may load. */
  const [near, setNear] = useState(false);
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
  }
  useEffect(() => () => setOpen(false), [path, setOpen]);

  const here = pages.find((p) => isCurrent(p.href, path))?.name ?? null;
  /** On an occasion's page the menu says which one. */
  const occasion = occasions.find((o) => path === `/occasions/${o.slug}`)?.name;
  // The last thing used wins, so there is never more than one highlight
  const active = on ? (over ?? focus ?? (open ? "Occasions" : null) ?? going ?? here) : null;
  const { box, shape } = useGlide(active, pill, path);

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
    else later(() => show(false), 180);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => {
      clearTimeout(timer.current);
      kept.current = false;
      setOpen(false);
    };
    const away = (e: Event) => {
      if (!button.current?.closest("li")?.contains(e.target as Node)) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (box.current?.contains(document.activeElement)) button.current?.focus();
      close();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open, box, setOpen]);

  return (
    <nav aria-label="Main" className="nav" data-on={on ? "" : undefined} inert={!on}>
      <div
        ref={box}
        onPointerEnter={(e) => {
          if (e.pointerType === "touch") return;
          setNear(true);
          setFocus(null);
        }}
        onPointerMove={(e) => {
          down.current = e.movementY > Math.abs(e.movementX) * 0.35;
        }}
        onPointerLeave={leave}
      >
        <Pill ref={shape} on={!!active} />
        <ul role="list">
          {pages.map(({ name, href }) => (
            <li
              key={href}
              data-option={name}
              data-active={active === name ? "" : undefined}
              // The ring for the keyboard. The browser also shows its own after a click, as soon as any key is pressed
              data-keys={focus === name ? "" : undefined}
              onPointerEnter={enter(name)}
              onFocus={(e) => {
                const keys = e.target.matches(":focus-visible");
                setFocus(keys ? name : null);
                if (!keys) return;
                setNear(true);
                setOver(null);
              }}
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
                    <span>
                      {name}
                      {occasion && (
                        <span key={occasion} className="nav-here">
                          {" "}
                          · {occasion}
                        </span>
                      )}
                    </span>
                    <svg
                      key={occasion ?? ""}
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1 1.2L5 5.4L9 1.2" />
                    </svg>
                  </button>
                  <OccasionsPanel
                    open={open}
                    near={near}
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
