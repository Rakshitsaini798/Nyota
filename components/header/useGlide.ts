import { useLayoutEffect, useRef } from "react";

/** How long one glide takes, in milliseconds. */
const TIME = 340;
/** How strongly the shape is drawn to its place. With the small push at the start it is a smooth ease-out, and it never swings past. */
const PULL = 0.02;
const PUSH = 0.3;

/** Left, top, right and bottom of an option, inside the menu. */
export type Box = [number, number, number, number];

/** One number on its way from a to b. Where it is after t milliseconds: */
function path(a: number, b: number, speed: number) {
  const d = a - b;
  // Already heading there faster than it could stop: ease off, so it does not swing past
  const v = speed * d < 0 && Math.abs(speed) > PULL * Math.abs(d) ? -PULL * d : d ? speed : 0;
  const w = v + PULL * d;
  const far = (t: number) => (d + w * t) * Math.exp(-PULL * t);
  const rest = far(TIME);
  return {
    at: (t: number) => (t >= TIME ? b : b + far(t) - rest * (t / TIME) ** 2),
    speed: (t: number) => (t >= TIME ? 0 : (w - PULL * (d + w * t)) * Math.exp(-PULL * t) - (2 * rest * t) / TIME ** 2),
  };
}

type Path = ReturnType<typeof path>;
/** Hands a movement to the browser, so it stays smooth even while a new page is being put together. */
const run = (el: HTMLElement, start: number, at: (t: number) => string) => {
  const moving = el.animate(
    Array.from({ length: 35 }, (_, n) => ({ transform: at((n / 34) * TIME) })),
    TIME,
  );
  moving.startTime = start;
  return moving;
};

/**
 * One shape that glides behind the options of a menu.
 *
 * Give `box` to the menu and `shape` to the shape inside it. Every option has a data-option
 * with its name, and `active` is the one to be behind. When the option changes halfway,
 * the shape carries on from where it is, at the speed it has, so it turns instead of jumping.
 * Without an active option it fades out, and it fades in again on the next one.
 *
 * `draw` turns a position into a transform for each part of the shape. `words` is anything that
 * changes how wide the options are: when it does, they make room for each other in the same movement.
 */
export function useGlide(active: string | null, draw: (box: Box) => string[], words = "") {
  const box = useRef<HTMLDivElement>(null);
  const shape = useRef<HTMLSpanElement>(null);
  const now = useRef({
    start: -TIME,
    to: "",
    paths: null as Path[] | null,
    runs: [] as Animation[],
    /** Where the menu begins in the window. */
    left: null as number | null,
    options: new Map<HTMLElement, { x: number; way: Path; start: number; run?: Animation }>(),
  });

  useLayoutEffect(() => {
    const host = box.current!;
    const parts = [...shape.current!.children] as HTMLElement[];
    const options = [...host.querySelectorAll<HTMLElement>("[data-option]")];
    const g = now.current;
    const time = Number(document.timeline.currentTime);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const live = host.dataset.live !== undefined;

    const find = (name: string): Box | null => {
      const el = options.find((o) => o.dataset.option === name);
      // Without the movement an option may be in the middle of
      return el?.offsetWidth ? [el.offsetLeft, el.offsetTop, el.offsetLeft + el.offsetWidth, el.offsetTop + el.offsetHeight] : null;
    };

    const move = (name: string, glide: boolean, shift = 0) => {
      const to = find(name);
      if (!to) return;
      const gone = time - g.start;
      const from = g.paths?.map((p, i) => p.at(gone) + (i % 2 ? 0 : shift)) as Box | undefined;
      const speeds = g.paths?.map((p) => p.speed(gone));
      const resting = !speeds || speeds.every((v) => Math.abs(v) < 0.001);
      g.runs.forEach((r) => r.cancel());
      g.paths = to.map((b, i) => (from && glide ? path(from[i], b, resting ? PUSH * PULL * (b - from[i]) : speeds![i]) : path(b, b, 0)));
      g.start = glide ? time : -TIME;
      g.to = name;
      draw(to).forEach((transform, i) => (parts[i].style.transform = transform));
      const paths = g.paths;
      g.runs = glide ? parts.map((part, i) => run(part, time, (t) => draw(paths.map((p) => p.at(t)) as Box)[i])) : [];
    };

    /** Where every option stands now. If that has changed, it glides there from where it was seen last. */
    const place = (glide: boolean) => {
      g.left = host.getBoundingClientRect().left;
      for (const el of options) {
        const x = g.left + el.offsetLeft;
        const was = g.options.get(el);
        if (was && glide && Math.abs(was.x - x) < 0.5) continue;
        was?.run?.cancel();
        const gone = was ? time - was.start : 0;
        const d = was && glide ? was.x + was.way.at(gone) - x : 0;
        const way = path(d, 0, was?.way.speed(gone) || -PUSH * PULL * d);
        g.options.set(el, { x, way, start: time, run: d ? run(el, time, (t) => `translateX(${way.at(t)}px)`) : undefined });
      }
    };

    const before = g.left;
    place(live && !calm);
    const shift = before === null ? 0 : before - g.left!;
    const to = active ? find(active) : null;
    if (active && to && (active !== g.to || Math.abs(shift) > 0.5 || to.some((v, i) => Math.abs(v - g.paths![i].at(TIME)) > 0.5))) {
      // Nothing to glide from while it cannot be seen
      move(active, live && !calm && Number(getComputedStyle(shape.current!).opacity) > 0.03, shift);
    } else if (!active && g.paths && Math.abs(shift) > 0.5) {
      // On its way out it stays where it was seen
      const at = g.paths.map((p, i) => p.at(time - g.start) + (i % 2 ? 0 : shift)) as Box;
      g.runs.forEach((r) => r.cancel());
      draw(at).forEach((transform, i) => (parts[i].style.transform = transform));
      g.paths = at.map((v) => path(v, v, 0));
      g.to = "";
    }
    // From here on the shape marks the current page, and the plain CSS mark steps back
    host.dataset.live = "";

    // A new font or window size moves the options, and the shape with them
    const settle = () => {
      place(false);
      if (g.to) move(g.to, false);
    };
    let first = true;
    const watch = new ResizeObserver(() => {
      if (first) first = false;
      else settle();
    });
    watch.observe(host);
    options.forEach((el) => watch.observe(el));
    addEventListener("resize", settle);
    return () => {
      watch.disconnect();
      removeEventListener("resize", settle);
    };
  }, [active, draw, words]);

  return { box, shape };
}
