"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { occasions, soon } from "@/content/occasions";
import { Play } from "../art";
import { choosing } from "../create/steps";
import { Logo } from "../Logo";
import { showDialog } from "../showDialog";
import { isCurrent, pages } from "./pages";

/** Phones and touch tablets: a full-screen menu with every page of the header in it. */
export function PhoneMenu({ path }: { path: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [listed, setListed] = useState(false);
  const close = () => menu.current?.close();
  const open = () => {
    // On an occasion's page the names are already there
    setListed(path.startsWith("/occasions"));
    showDialog(menu.current);
  };

  // Closed whenever another page opens, also with the phone's back button
  useEffect(() => close, [path]);

  return (
    <>
      <button type="button" className="menu-button menu-opens press" aria-label="Open the menu" aria-haspopup="dialog" onClick={open}>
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
                {name === "Occasions" ? (
                  <>
                    <button type="button" className="menu-page" aria-expanded={listed} aria-controls="menu-list" aria-current={isCurrent(href, path) && "true"} onClick={() => setListed(!listed)}>
                      {name}
                      <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 2L10 10L18 2" />
                      </svg>
                    </button>
                    <div id="menu-list" className="menu-list" data-open={listed ? "" : undefined} inert={!listed}>
                      <ul role="list">
                        {[...occasions.map((o) => [o.name, `/occasions/${o.slug}`]), ["All occasions", href]].map(([name, href]) => (
                          <li key={href} className={name === "All occasions" ? "menu-all" : undefined}>
                            <Link href={href} aria-current={path === href ? "page" : undefined} onNavigate={close}>
                              {name}
                            </Link>
                          </li>
                        ))}
                        <li className="menu-soon">{soon.more}</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={href} className="menu-page" aria-current={isCurrent(href, path)} onNavigate={close}>
                    {name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href={choosing.begin} className="btn-play menu-create" onNavigate={close}>
          <Play />
          Create your video
        </Link>
      </dialog>
    </>
  );
}
