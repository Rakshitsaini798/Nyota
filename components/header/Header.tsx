"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { type MouseEvent, Suspense, useLayoutEffect, useRef, useState } from "react";
import { Play } from "../art";
import { Logo } from "../Logo";
import { CreateSteps, StepsHere, type StepsState } from "./CreateSteps";
import { MainMenu } from "./MainMenu";
import { useOwnButton } from "./OwnButton";
import { PhoneMenu } from "./PhoneMenu";

/** The header, for the page that is open now. */
export function HeaderHere() {
  // Taken from the page itself, not from the address: a page still to be built is served from
  // app/coming-soon, and a wrong address under /templates belongs to no option at all
  const path = useSelectedLayoutSegments()
    .filter((part) => part !== "coming-soon" && !part.startsWith("("))
    .join("/");
  return <Header path={`/${path}`} />;
}

/** True once the page has moved a little: the header then becomes a floating bar. */
function useFloat() {
  const [float, setFloat] = useState(false);
  useLayoutEffect(() => {
    // Two different places, so that it cannot flicker between the two
    const look = () => setFloat((was) => scrollY > (was ? 6 : 28));
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  return float;
}

/** Every page after the first one fades in. It is marked in the same moment as the page changes, so the very first page never waits for it. */
function useMoved(path: string) {
  const first = useRef(path);
  useLayoutEffect(() => {
    if (path !== first.current) document.documentElement.dataset.moved = "";
  }, [path]);
}

/** After a click with the mouse the option is not left "selected", so the ring for the keyboard never shows up by itself. */
const letGo = (e: MouseEvent) => {
  if (e.detail > 0) (e.target as HTMLElement).closest<HTMLElement>("a, button")?.blur();
};

/**
 * One bar with three places: the logo, the middle and the button. Each page decides what stands in them.
 *
 *   homepage        the menu, and a quiet link until the hero's own button has left the screen
 *   template page   the menu, and "Use this template" once the page's own button is out of view
 *   Create          the four steps, and "Save and exit"
 *   the others      the menu, and "Create your video"
 */
export function Header({ path }: { path: string }) {
  const float = useFloat();
  useMoved(path);
  const [open, setOpen] = useState(false);
  const [steps, setSteps] = useState<StepsState>({ step: "template", reach: 0 });
  const own = useOwnButton();

  const creating = path === "/create";
  const template = path.startsWith("/templates/") ? path.slice(11) : "";
  const use = !!template && own === false;
  const quiet = path === "/" && own !== false;
  const on = (yes: boolean) => (yes ? "" : undefined);

  return (
    <>
      <header className="head" data-float={on(float)} data-create={on(creating)} onClick={letGo}>
        <i className="head-skin" aria-hidden="true" />
        <div className="head-in">
          <Link href="/" aria-label="Nyota, home" className="head-logo press">
            <Logo />
          </Link>
          <div className="head-mid">
            <MainMenu path={path} on={!creating} open={open} setOpen={setOpen} />
            <CreateSteps {...steps} on={creating} />
            {creating && (
              <Suspense>
                <StepsHere tell={setSteps} />
              </Suspense>
            )}
          </div>
          <div className="head-end">
            <Link href={use ? `/create?template=${template}` : "/create"} className="btn-play head-create" data-on={on(!creating)} data-quiet={on(quiet)}>
              <Play />
              <span className="head-words">
                <span data-on={on(!use)}>
                  Create<i> your video</i>
                </span>
                <span data-on={on(use)}>Use this template</span>
              </span>
            </Link>
            <Link href="/templates" aria-label="Save and exit" className="head-exit press" data-on={on(creating)}>
              <span className="head-long">Save and exit</span>
              <span className="head-short">Exit</span>
            </Link>
            <PhoneMenu path={path} />
          </div>
        </div>
      </header>
      {/* Where the invitation in the hero reaches the header, it lies under it */}
      {path === "/" && <i className="head-shade" aria-hidden="true" />}
      {/* The page steps back while the Occasions menu is open */}
      <i className="veil" data-on={on(open)} aria-hidden="true" />
    </>
  );
}
