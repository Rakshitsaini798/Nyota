"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { occasions } from "@/content/occasions";
import { Logo } from "./Logo";

const pages = [
  ["Home", "/"],
  ["Templates", "/templates"],
  ["How it works", "/how-it-works"],
] as const;

/** Phones and tablets: a full-screen menu with every page of the header in it. */
export function PhoneMenu({ current }: { current?: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // Closed again whenever its page is left
  useLayoutEffect(() => {
    const el = menu.current;
    return () => el?.close();
  }, []);

  return (
    <>
      <button type="button" className="menu-button press lg:hidden" aria-label="Open the menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M3 8H21M3 16H21" />
        </svg>
      </button>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-top">
          <Logo />
          <button type="button" className="menu-button press" aria-label="Close the menu" onClick={close}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5L19 19M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Menu" className="display">
          <ul role="list">
            {pages.map(([name, href]) => (
              <li key={href}>
                <Link href={href} aria-current={current === href ? "page" : undefined} onNavigate={close}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <p id="menu-occasions">Occasions</p>
          <ul role="list" aria-labelledby="menu-occasions" className="menu-six">
            {occasions.map((o) => (
              <li key={o.slug}>
                <Link href={`/occasions/${o.slug}`} aria-current={current === `/occasions/${o.slug}` ? "page" : undefined} onNavigate={close}>
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/create" className="btn menu-create" onNavigate={close}>
          Create your video
        </Link>
      </dialog>
    </>
  );
}
