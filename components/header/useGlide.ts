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

/**
 * One shape that glides behind the options of a menu.
 *
 * Give `box` to the menu and `shape` to the shape inside it. Every option has a data-option
 * with its name, and `active` is the one to be behind. When the option changes halfway,
 * the shape carries on from where it is, at the speed it has, so it turns instead of jumping.
 * Without an active option it fades out, and it fades in again on the next one.
 *
 * `draw` turns a position into a transform for each part of the shape, so the browser can
 * move it smoothly even while a new page is being put together.
 */
export function useGlide(active: string | null, draw: (box: Box) => string[]) {
  const box = useRef<HTMLDivElement>(null);
  const shape = useRef<HTMLSpanElement>(null);
  const now = useRef({ start: -TIME, to: "", paths: null as ReturnType<typeof path>[] | null, runs: [] as Animation[] });

  useLayoutEffect(() => {
    const host = box.current!;
    const parts = [...shape.current!.children] as HTMLElement[];
    const g = now.current;

    const find = (name: string): Box | null => {
      const el = host.querySelector<HTMLElement>(`[data-option="${name}"]`);
      if (!el?.offsetWidth) return null;
      const [a, b] = [host.getBoundingClientRect(), el.getBoundingClientRect()];
      return [b.left - a.left, b.top - a.top, b.right - a.left, b.bottom - a.top];
    };
    const show = (at: Box) => draw(at).forEach((transform, i) => (parts[i].style.transform = transform));

    const move = (name: string, glide: boolean) => {
      const to = find(name);
      if (!to) return;
      const time = Number(document.timeline.currentTime);
      const gone = time - g.start;
      const from = g.paths?.map((p) => p.at(gone)) as Box | undefined;
      const speeds = g.paths?.map((p) => p.speed(gone));
      const resting = !speeds || speeds.every((v) => Math.abs(v) < 0.001);
      g.runs.forEach((run) => run.cancel());
      g.paths = to.map((b, i) => (from && glide ? path(from[i], b, resting ? PUSH * PULL * (b - from[i]) : speeds![i]) : path(b, b, 0)));
      g.start = glide ? time : -TIME;
      g.to = name;
      show(to);
      if (!glide) return void (g.runs = []);
      const frames = Array.from({ length: 35 }, (_, n) => draw(g.paths!.map((p) => p.at((n / 34) * TIME)) as Box));
      g.runs = parts.map((part, i) => {
        const run = part.animate(
          frames.map((f) => ({ transform: f[i] })),
          TIME,
        );
        run.startTime = time;
        return run;
      });
    };

    if (active && active !== g.to) {
      // Nothing to glide from while it cannot be seen
      const seen = host.dataset.live !== undefined && Number(getComputedStyle(shape.current!).opacity) > 0.03;
      move(active, seen && !matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
    // From here on the shape marks the current page, and the plain CSS mark steps back
    host.dataset.live = "";

    // A new font or window size moves the options, and the shape with them
    let first = true;
    const watch = new ResizeObserver(() => {
      if (first) first = false;
      else if (g.to) move(g.to, false);
    });
    watch.observe(host);
    host.querySelectorAll("[data-option]").forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [active, draw]);

  return { box, shape };
}
