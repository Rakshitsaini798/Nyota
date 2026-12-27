import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";

type Place = { x: number; y: number; w: number };
export const GLIDE = { duration: 400, easing: "cubic-bezier(0.77, 0, 0.175, 1)" };

/** Where something stands: the middle of it, or of the part that `data-glide-by` names. */
const placeOf = (el: HTMLElement, box: HTMLElement): Place => {
  const by = (el.dataset.glideBy && el.querySelector<HTMLElement>(el.dataset.glideBy)) || el;
  const { left, top } = cornerIn(by, box);
  return { x: left + by.offsetWidth / 2, y: top + by.offsetHeight / 2, w: by.offsetWidth };
};

/** Where something is laid out in a box, whatever is moving right now. What moves becomes a box of its own, so it takes every step on the way up. */
export function cornerIn(el: HTMLElement, box: HTMLElement) {
  let [left, top] = [0, 0];
  for (let at: Element | null = el; at instanceof HTMLElement && at !== box; at = at.offsetParent) {
    left += at.offsetLeft;
    top += at.offsetTop;
  }
  return { left, top };
}

/**
 * Things that change places travel there. Everything in the box with `data-glide` is watched, and when `order` changes,
 * each one starts where it was seen last, also in the middle of another change.
 */
export function useGlide(box: RefObject<HTMLElement | null>, order: string) {
  const last = useRef<{ order: string; places: Map<string, Place> }>(undefined);
  useLayoutEffect(() => {
    const places = new Map<string, Place>();
    const was = last.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const el of box.current?.querySelectorAll<HTMLElement>("[data-glide]") ?? []) {
      const id = el.dataset.glide!;
      const now = placeOf(el, box.current!);
      places.set(id, now);
      const before = was?.places.get(id);
      if (!before || was!.order === order || !before.w || !now.w) continue;
      // Still on its way from an earlier change
      const way = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      const [dx, dy] = [before.x + way.e - now.x, before.y + way.f - now.y];
      for (const old of el.getAnimations()) if (old.id === "glide") old.cancel();
      if (Math.abs(dx) + Math.abs(dy) < 1) continue;
      const grow = el.dataset.glideSize === undefined ? "" : ` scale(${(before.w * way.a) / now.w})`;
      if (calm) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease", id: "glide" });
      else el.animate([{ transform: `translate(${dx}px, ${dy}px)${grow}` }, { transform: "none" }], { ...GLIDE, id: "glide" });
    }
    last.current = { order, places };
  });
  // The window may have changed in the meantime
  useEffect(() => {
    const watch = new ResizeObserver(() => {
      for (const el of box.current?.querySelectorAll<HTMLElement>("[data-glide]") ?? []) last.current?.places.set(el.dataset.glide!, placeOf(el, box.current!));
    });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, [box]);
}
