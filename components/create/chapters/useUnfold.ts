import { type RefObject, useLayoutEffect, useRef } from "react";
import { PHONE, TOUCH } from "../useMedia";
import { bringIn } from "./bringIn";

/** After "Next" the new chapter, or the new card of an event, starts at the top of a phone. A `field` gets the focus. Otherwise it is the first one, or on a touch screen the title. */
export type Aim = { next?: true; field?: string } | null;

const headOf = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 70;

/**
 * Moves the page along with something that is unfolding, in the same time. `lines` are good places for the page to stop:
 * the lines above it, and last its own top, all as they will be once everything above it is folded. `height` is how tall
 * it will be, and `fold` the part that grows until it is `full`.
 */
export function follow(lines: number[], height: number, fold: HTMLElement, full: number) {
  const head = headOf();
  const top = lines[lines.length - 1];
  const bar = document.querySelector(".dock-in")?.getBoundingClientRect();
  const floor = bar?.height ? bar.top : innerHeight;
  // The page moves as little as it can to show all of it, or else its top
  const least = Math.min(top - head - 12, top + height + 24 - floor);
  const stops = lines.map((line) => line - head - 12);
  const way = lines[0] >= head && least <= 0 ? 0 : (stops.find((stop) => stop >= least) ?? least);
  if (Math.abs(way) < 1) return;

  const from = scrollY;
  const start = fold.offsetHeight;
  let frame = requestAnimationFrame(function step() {
    // How far it is open says how far the page has moved
    const part = full - start < 1 ? 1 : (fold.getBoundingClientRect().height - start) / (full - start);
    scrollTo({ top: from + way * part, behavior: "instant" });
    if (part < 0.999) frame = requestAnimationFrame(step);
  });
  // The customer's own scrolling always wins
  const stop = () => cancelAnimationFrame(frame);
  addEventListener("wheel", stop, { once: true, passive: true });
  addEventListener("touchstart", stop, { once: true, passive: true });
  return () => {
    stop();
    removeEventListener("wheel", stop);
    removeEventListener("touchstart", stop);
  };
}

/**
 * What happens when another chapter opens. The styles fold one and unfold the other; this moves the page along with
 * them, in the same time and on the same curve, so that the new chapter is where the eye expects it and nothing jumps.
 */
export function useUnfold(list: RefObject<HTMLElement | null>, open: string | undefined, aimRef: RefObject<Aim>) {
  const shown = useRef(open);
  useLayoutEffect(() => {
    if (shown.current === open) return;
    shown.current = open;
    const box = list.current!;
    const chapter = box.querySelector<HTMLElement>(".chapter[data-open]");
    const target = aimRef.current;
    aimRef.current = null;

    if (chapter) {
      const field = target?.field && chapter.querySelector<HTMLElement>(target.field);
      // The events begin with the pictures to choose from, so there the title comes first
      const first = matchMedia(TOUCH).matches || chapter.dataset.chapter === "events" ? null : chapter.querySelector<HTMLElement>("input.fill, textarea.fill, .scribe-in");
      (field || first || chapter.querySelector<HTMLElement>(".chapter-page h2"))?.focus({ preventScroll: true });
    }
    if (matchMedia(PHONE).matches) {
      // One chapter at a time, from its top, or with the field that needs another look in sight
      scrollTo({ top: 0, behavior: "instant" });
      const wrong = target?.field && chapter?.querySelector(target.field);
      if (wrong) requestAnimationFrame(() => bringIn(wrong.closest(".fits, .entry, .scribe, .tiles") ?? wrong));
      return;
    }
    if (!chapter) return;

    // Where it will be when everything above it is folded
    const all = [...box.querySelectorAll<HTMLElement>(".chapter")];
    const at = all.indexOf(chapter);
    const gap = parseFloat(getComputedStyle(box).rowGap) || 0;
    let top = all[0].getBoundingClientRect().top;
    /** The tops of the lines above it, which are good places for the page to stop, so that the header cuts through none of them. */
    const lines = all.slice(0, at).map((c) => {
      const line = top;
      top += c.querySelector<HTMLElement>(".row")!.offsetHeight + gap;
      return line;
    });
    const leaf = chapter.querySelector<HTMLElement>(".chapter-page")!;
    return follow([...lines, top], leaf.offsetHeight, leaf.parentElement!.parentElement!, leaf.offsetHeight);
  }, [list, open, aimRef]);
}
