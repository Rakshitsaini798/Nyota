"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { occasions } from "@/content/occasions";
import { Logo } from "../Logo";
import { isCurrent, pages } from "./pages";

/** Phones and touch tablets: a full-screen menu with every page of the header in it. */
export function PhoneMenu({ path }: { path: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // Closed whenever another page opens, also with the phone's back button
  useEffect(() => close, [path]);

  return (
    <>
      <button type="button" className="menu-button menu-opens press" aria-label="Open the menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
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
        <nav aria-label="Menu">
          <ul role="list" className="display">
            {pages.map(({ name, href }) => (
              <li key={href}>
                <Link href={href} className="menu-page" aria-current={isCurrent(href, path)} onNavigate={close}>
                  {name}
                </Link>
                {name === "Occasions" && (
                  <ul role="list" className="menu-six">
                    {occasions.map((o) => (
                      <li key={o.slug}>
                        <Link href={`/occasions/${o.slug}`} aria-current={isCurrent(`/occasions/${o.slug}`, path)} onNavigate={close}>
                          {o.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/create" className="btn menu-create" aria-current={isCurrent("/create", path)} onNavigate={close}>
          Create your video
        </Link>
      </dialog>
    </>
  );
}
