import { type RefObject, useLayoutEffect } from "react";

let pen: CanvasRenderingContext2D | null | undefined;
/** How wide words are when they are written with this font, all together and the longest one alone. */
export function widthOf(words: string, font: string) {
  pen ??= document.createElement("canvas").getContext("2d");
  if (!pen) return { all: 0, word: 0 };
  pen.font = font;
  const wide = (text: string) => pen!.measureText(text).width * 1.03;
  return { all: wide(words), word: Math.max(0, ...words.split(/\s+/).map(wide)) };
}

/**
 * How large words can be written in a space. They start at `most`. Longer ones shrink a little, down to `least`,
 * and then go on in a second line. Only a single word that is wider than the space becomes smaller than that.
 */
export function sizeFor({ all, word }: { all: number; word: number }, room: number, most: number, least: number, floor: number) {
  const one = Math.min(most, (room / all) * most);
  if (!all || one >= least) return one || most;
  return Math.max(floor, Math.min(least, (room / word) * most));
}

/** Sets `--size` on a field, from the `--most`, `--least` and `--floor` in its styles, again whenever the words or the space change. */
export function useWriting(box: RefObject<HTMLElement | null>, words: string) {
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    let here = true;
    const field = el.querySelector("textarea")!;
    const font = () => {
      const s = getComputedStyle(field);
      return (size: number) => `${s.fontStyle} ${s.fontWeight} ${size}px ${s.fontFamily}`;
    };
    const fit = () => {
      if (!here) return;
      const s = getComputedStyle(el);
      const [most, least, floor] = ["--most", "--least", "--floor"].map((name) => parseFloat(s.getPropertyValue(name)));
      const side = parseFloat(getComputedStyle(field).paddingLeft) * 2;
      el.style.setProperty("--size", `${sizeFor(widthOf(words, font()(most)), el.clientWidth - side - 2, most, least, floor).toFixed(1)}px`);
    };
    fit();
    // The letters of Hindi and Marathi arrive when they are first needed
    document.fonts.load(font()(30), words || "a").then(fit, () => {});
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => {
      here = false;
      watch.disconnect();
    };
  }, [box, words]);
}
