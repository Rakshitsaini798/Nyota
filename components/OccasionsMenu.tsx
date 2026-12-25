"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { occasions } from "@/content/occasions";

/** "Occasions" in the header: a button that opens a small list of all six. */
export function OccasionsMenu({ className, current }: { className: string; current?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Closed again whenever its page is left
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button ref={button} type="button" className={`${className} nav-more`} aria-expanded={open} aria-current={current?.startsWith("/occasions") ? "true" : undefined} onClick={() => setOpen(!open)}>
        Occasions
        <svg width="7" height="5" viewBox="0 0 7 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M1 1L3.5 3.7L6 1" />
        </svg>
      </button>
      <ul role="list" className="nav-list" data-open={open || undefined}>
        {occasions.map((o) => (
          <li key={o.slug}>
            <Link href={`/occasions/${o.slug}`} aria-current={current === `/occasions/${o.slug}` ? "page" : undefined} onNavigate={() => setOpen(false)}>
              {o.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
