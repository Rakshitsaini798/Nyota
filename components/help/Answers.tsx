"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Opens or closes one question. The browser's own <details> does the rest: the keyboard, and finding words inside closed answers. */
function toggle(el: HTMLDetailsElement) {
  const body = el.querySelector<HTMLElement>(".ask-body")!;
  const shut = el.open && !("closing" in el.dataset);
  // Halfway through a movement it carries on from where it is
  const from = el.open ? body.offsetHeight : 0;
  body.getAnimations().forEach((a) => a.cancel());
  el.open = true;
  el.toggleAttribute("data-closing", shut);
  const done = () => {
    if (shut) el.open = false;
    el.removeAttribute("data-closing");
  };
  if (calm()) return done();
  const to = shut ? 0 : body.offsetHeight;
  const move = body.animate(
    [
      { height: `${from}px`, opacity: shut ? 1 : 0.2 },
      { height: `${to}px`, opacity: shut ? 0 : 1 },
    ],
    { duration: shut ? 200 : 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
  );
  move.onfinish = done;
}

/**
 * The list of questions. Every question has its own address: /faq#delivery-time opens that answer.
 * The one that was opened last is in the address bar, and "Copy link" copies it.
 */
export function Answers({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const look = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!(el instanceof HTMLDetailsElement) || !box.current?.contains(el)) return;
      el.open = true;
      el.scrollIntoView({ block: "start", behavior: "instant" });
    };
    look();
    addEventListener("hashchange", look);
    return () => removeEventListener("hashchange", look);
  }, []);

  const click = async (e: MouseEvent) => {
    const at = e.target as Element;
    const el = at.closest("details");
    if (!el) return;
    if (at.closest("summary")) {
      e.preventDefault();
      toggle(el);
      const open = el.open && !("closing" in el.dataset);
      history.replaceState(null, "", open ? `#${el.id}` : location.pathname);
      return;
    }
    const copy = at.closest<HTMLElement>(".ask-copy");
    if (!copy) return;
    const say = copy.querySelector("span")!;
    history.replaceState(null, "", `#${el.id}`);
    try {
      await navigator.clipboard.writeText(location.href);
      say.textContent = "Link copied";
    } catch {
      say.textContent = "The link is in the address bar";
    }
    setTimeout(() => (say.textContent = "Copy link"), 2400);
  };

  return (
    <div ref={box} onClick={click}>
      {children}
    </div>
  );
}
