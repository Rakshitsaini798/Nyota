import { halt, run, type Runner } from "./engine";
import { clamp } from "./geom";

/**
 * Scroll scenes. Each one is a drawing function of its place on the page, `q`,
 * from 0 to 1. Nothing depends on what was drawn before, so scrolling back,
 * refreshing halfway or jumping to the end always gives the right picture.
 * The page itself scrolls normally.
 */
export type Page = {
  /** Size of the window, and one layout unit, in pixels. */
  vw: number;
  vh: number;
  u: number;
  small: boolean;
};
type Edge = readonly [part: number, screen: number];
export type Track = {
  el: HTMLElement;
  /** Starts when this part of the element (0 top, 1 bottom) meets this part of the screen (0 top, 1 bottom). */
  from: Edge;
  to: Edge;
  draw: (q: number, page: Page) => void;
  /** Finds sizes and places again, after a resize. */
  fit?: (page: Page) => void;
  /** The finished picture, for reduced motion. */
  rest?: number;
  /** Seconds it trails behind the wheel. */
  lag?: number;
};
export type Story = (root: HTMLElement) => Track[];

/** Spans used again and again. */
export const pin = { from: [0, 0], to: [1, 1] } as const;
export const pass = { from: [0, 1], to: [1, 0] } as const;
export const enter = (end = 0.4) => ({ from: [0, 1], to: [0, end] }) as const;
export const leave = { from: [1, 1], to: [1, 0] } as const;

/** Place on the page, ignoring any transform a scene has put on it. */
export function place(el: HTMLElement, until?: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let e: HTMLElement | null = el; e && e !== until; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

class Scene implements Runner {
  private a = 0;
  private span = 1;
  private v = -1;
  private goal = 0;

  constructor(
    private t: Track,
    private page: Page,
  ) {}

  measure() {
    const { el, from, to, fit } = this.t;
    const { y, h } = place(el);
    const at = (e: Edge) => y + e[0] * h - e[1] * this.page.vh;
    this.a = at(from);
    this.span = Math.max(1, at(to) - this.a);
    fit?.(this.page);
    this.v = -1;
  }

  /** Off screen the goal stays at 0 or 1, so nothing is drawn. */
  follow(y: number) {
    this.goal = clamp((y - this.a) / this.span);
    if (this.v < 0) this.show(this.goal);
    else if (this.goal !== this.v) run(this);
  }

  show(v: number) {
    this.v = v;
    this.t.draw(v, this.page);
  }

  step(dt: number) {
    const far = Math.abs(this.goal - this.v) * this.span;
    // A jump down the page lands at once; ordinary scrolling is only smoothed
    if (far < 0.4 || far > this.page.vh * 1.1) this.show(this.goal);
    else this.show(this.v + (this.goal - this.v) * (1 - Math.exp(-dt / (this.t.lag ?? 0.075))));
    return this.v !== this.goal;
  }

  stop() {
    halt(this);
  }
}

/** Runs one world's scroll scenes until the returned function is called. */
export function tell(root: HTMLElement, story: Story) {
  const page: Page = { vw: 0, vh: 0, u: 0, small: false };
  const scenes: Scene[] = [];
  const tracks = story(root);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  for (const t of tracks) scenes.push(new Scene(t, page));

  const follow = () => {
    if (still.matches) return;
    const y = scrollY;
    for (const s of scenes) s.follow(y);
  };
  const measure = () => {
    page.vw = document.documentElement.clientWidth;
    page.vh = document.documentElement.clientHeight;
    page.u = Math.min(page.vw / 100, 25.6);
    page.small = page.vw < 700;
    for (const s of scenes) s.measure();
    if (still.matches) scenes.forEach((s, i) => (s.stop(), s.show(tracks[i].rest ?? 1)));
    else follow();
  };
  const sized = new ResizeObserver(measure);
  sized.observe(root);
  sized.observe(document.documentElement);
  addEventListener("scroll", follow, { passive: true });
  still.addEventListener("change", measure);
  measure();
  return () => {
    sized.disconnect();
    removeEventListener("scroll", follow);
    still.removeEventListener("change", measure);
    for (const s of scenes) s.stop();
  };
}
