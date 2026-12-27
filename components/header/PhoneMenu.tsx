"use client";

import Link from "next/link";
import { type ComponentProps, useEffect, useState } from "react";
import { occasions, soon } from "@/content/occasions";
import { Play } from "../art";
import { choosing } from "../create/steps";
import { Logo } from "../Logo";
import { useOver } from "../useOver";
import { isCurrent, pages } from "./pages";

/** A link in the menu. The new page takes the place of the menu in the browser's history, and the page that is open already is not opened once more. */
function Way({ href, leave, close, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string; leave: () => void; close: () => void }) {
  return (
    <Link
      {...rest}
      href={href}
      replace
      onNavigate={(e) => {
        if (href !== location.pathname + location.search) return leave();
        e.preventDefault();
        close();
      }}
    />
  );
}

/** Phones and touch tablets: a full-screen menu with every page of the header in it. */
export function PhoneMenu({ path }: { path: string }) {
  const [listed, setListed] = useState(false);
  const { dialog, open, close, leave } = useOver();
  // Closed whenever another page opens
  useEffect(() => leave, [path, leave]);

  return (
    <>
      <button
        type="button"
        className="menu-button menu-opens press"
        aria-label="Open the menu"
        aria-haspopup="dialog"
        onClick={() => {
          // On an occasion's page the names are already there
          setListed(path.startsWith("/occasions"));
          open();
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M3 8H21M3 16H21" />
        </svg>
      </button>
      <dialog ref={dialog} className="menu" aria-label="Menu">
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
                            <Way {...{ leave, close }} href={href} aria-current={path === href ? "page" : undefined}>
                              {name}
                            </Way>
                          </li>
                        ))}
                        <li className="menu-soon">{soon.more}</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <Way {...{ leave, close }} href={href} className="menu-page" aria-current={isCurrent(href, path)}>
                    {name}
                  </Way>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Way {...{ leave, close }} href={choosing.begin} className="btn-play menu-create">
          <Play />
          Create your video
        </Way>
      </dialog>
    </>
  );
}
