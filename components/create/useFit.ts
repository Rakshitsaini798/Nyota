import { useLayoutEffect, type RefObject } from "react";

/** From the usual size of the lettering down to the smallest that is still easy to read. */
const sizes = [1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.66, 0.62];

/**
 * Keeps a card in the shape of its video, however long the names are:
 * the lettering is made a little smaller, step by step, until every line fits.
 */
export function useFit(card: RefObject<HTMLElement | null>, words: string) {
  useLayoutEffect(() => {
    const el = card.current;
    if (!el) return;
    let width = -1;
    const fit = () => {
      width = el.offsetWidth;
      const [w, h] = getComputedStyle(el).aspectRatio.split("/").map(Number);
      for (const size of sizes) {
        el.style.setProperty("--fit", String(size));
        // Without a fixed shape the card may simply be taller
        if (!w || !h || el.offsetHeight <= (width * h) / w + 1) break;
      }
    };
    fit();
    const watch = new ResizeObserver(() => el.offsetWidth !== width && fit());
    watch.observe(el);
    // Measured again once the Hindi or Marathi letters have arrived
    let here = true;
    document.fonts.ready.then(() => here && fit());
    return () => {
      here = false;
      watch.disconnect();
    };
  }, [card, words]);
}
