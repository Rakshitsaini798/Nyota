"use client";

import { useLayoutEffect, useRef } from "react";

/** Set for the rest of the visit once the opening has started. The script in app/layout.tsx reads it before the page is drawn. */
const KEY = "nyota-hero";

/**
 * How far the two sheets turn at the edge of the artwork, in degrees, and how far they shift, in the hero's own unit (--k),
 * so that it looks the same in every window. The film is closer, so it shifts further.
 */
const PAPER = { x: 1.5, y: 1.1, shift: 0.5 };
const FILM = { x: 1.6, y: 1.2, shift: 1.2 };

const turn = (d: typeof PAPER, x: number, y: number, k: number) =>
  `translate(${(x * d.shift * k).toFixed(2)}px, ${(y * d.shift * 0.6 * k).toFixed(2)}px) perspective(${(55 * k).toFixed(0)}px) rotateX(${(-y * d.y).toFixed(3)}deg) rotateY(${(x * d.x).toFixed(3)}deg)`;

/**
 * What the movement in hero.css cannot know by itself: whether the opening was already shown on this visit,
 * whether anyone can see the hero, whether a real video is playing in it, and where the mouse is.
 */
export function HeroLife() {
  const mark = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hero = mark.current!.parentElement!;
    const find = (name: string) => hero.querySelector<HTMLElement>(name)!;
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const off = new AbortController();
    const { signal } = off;

    // The opening plays by itself. When it is over, or was left halfway, it is not shown again
    if (!("seen" in root.dataset)) {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        // Storage is switched off: it is remembered until the page is loaded again
      }
      Promise.allSettled(hero.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => (root.dataset.seen = ""));
    }

    // Out of sight, everything holds still
    let near = true;
    const rest = () => hero.toggleAttribute("data-rest", !near || document.hidden);
    const watch = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      rest();
    });
    watch.observe(hero);
    document.addEventListener("visibilitychange", rest, { signal });
    rest();

    // A real video is playing: the frame and its line ease back to their places, and stay there
    const film = () => {
      if ("film" in hero.dataset) return;
      const parts = [".h-float", ".h-dot", ".h-run"].map(find);
      const place = (el: Element) => {
        const { translate, transform } = getComputedStyle(el);
        return { translate, transform };
      };
      const from = parts.map(place);
      hero.dataset.film = "";
      if (!calm.matches) parts.forEach((el, i) => el.animate([from[i], place(el)], { duration: 700, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }));
    };
    // "playing" does not travel up to the hero by itself, so it is caught on its way down
    hero.addEventListener("playing", film, { capture: true, signal });

    // The mouse over the artwork: both sheets turn towards it, and ease back when it leaves
    const [paper, sheet] = [find(".h-paper"), find(".h-film")];
    const to = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let [frame, last, k] = [0, 0, 0];
    const step = (now: number) => {
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / 170);
      last = now;
      at.x += (to.x - at.x) * ease;
      at.y += (to.y - at.y) * ease;
      const still = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.002;
      if (still && !to.x && !to.y) return stop();
      paper.style.transform = turn(PAPER, at.x, at.y, k);
      sheet.style.transform = turn(FILM, at.x, at.y, k);
      frame = still ? 0 : requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = at.x = at.y = to.x = to.y = 0;
      paper.style.transform = sheet.style.transform = "";
    };
    const aim = (x: number, y: number) => {
      [to.x, to.y] = [x, y];
      if (frame || (to.x === at.x && to.y === at.y)) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    hero.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" || calm.matches || !("seen" in root.dataset)) return;
        const box = hero.getBoundingClientRect();
        k = parseFloat(getComputedStyle(find(".h-disc")).width) / 46;
        // The artwork reaches from the left door to the edge of the film
        const [door, end] = [find(".h-flap-l"), find(".h-frame")].map((el) => el.getBoundingClientRect());
        const x = ((e.clientX - door.left) / (end.right - door.left)) * 2 - 1;
        const y = ((e.clientY - Math.max(door.top, box.top)) / (door.bottom - Math.max(door.top, box.top))) * 2 - 1;
        if (Math.abs(x) > 1 || Math.abs(y) > 1) aim(0, 0);
        else aim(x, y);
      },
      { signal },
    );
    hero.addEventListener("pointerleave", () => aim(0, 0), { signal });
    calm.addEventListener("change", stop, { signal });

    return () => {
      off.abort();
      watch.disconnect();
      stop();
    };
  }, []);

  return <i ref={mark} hidden />;
}
