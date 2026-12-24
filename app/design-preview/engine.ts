import { clamp } from "./geom";

/**
 * One motion engine for every effect. Each scene is a drawing function of its
 * progress `p`, which runs 0 to 1 while live and back again when it is left.
 * Because a frame depends only on `p`, an effect can turn round at any moment
 * without jumping or sticking.
 */
export type Frame = {
  /** Timeline: 0 at rest, 1 when the main effect has finished. */
  p: number;
  /** Strength of the gentle loop, eased so it never cuts off. */
  amp: number;
  /** Seconds, for loops. */
  t: number;
  dt: number;
  /** Pointer inside the scene, 0 to 1, smoothed. */
  x: number;
  y: number;
  live: boolean;
};

/** Finds its elements once and returns the drawing function, which reports whether particles are still falling. */
export type Setup = (root: HTMLElement) => (f: Frame) => boolean | void;

const FORWARD = 0.7;
const BACK = 0.42;

/** Anything that needs drawing: a hover effect or a scroll scene. All share one frame loop. */
export type Runner = { step(dt: number): boolean };
const active = new Set<Runner>();
let raf = 0;
let last = 0;

function tick(now: number) {
  const dt = last ? Math.min(0.04, (now - last) / 1000) : 1 / 60;
  last = now;
  for (const r of active) if (!r.step(dt)) active.delete(r);
  raf = active.size ? requestAnimationFrame(tick) : 0;
  if (!raf) last = 0;
}

export function run(r: Runner) {
  active.add(r);
  if (!raf) raf = requestAnimationFrame(tick);
}
export const halt = (r: Runner) => active.delete(r);

export class Rig implements Runner {
  private f: Frame = { p: 0, amp: 0, t: 0, dt: 0, x: 0.5, y: 0.5, live: false };
  private draw: (f: Frame) => boolean | void;
  private loop = false;
  private seen = true;
  private still = false;
  tx = 0.5;
  ty = 0.5;

  constructor(
    root: HTMLElement,
    setup: Setup,
    private forward = FORWARD,
  ) {
    this.draw = setup(root);
    this.draw(this.f);
  }

  /** Jump to the finished picture, for reduced motion. */
  pose(p: number) {
    this.still = true;
    active.delete(this);
    this.f = { ...this.f, p, amp: 0, dt: 0, live: p === 1 };
    this.draw(this.f);
  }

  set(live: boolean, loop = live) {
    this.still = false;
    this.f.live = live;
    this.loop = loop;
    this.wake();
  }

  /** Effects stop completely while off screen. */
  visible(seen: boolean) {
    this.seen = seen;
    if (seen) this.wake();
    else active.delete(this);
  }

  wake() {
    if (!this.seen || this.still) return;
    run(this);
  }

  stop() {
    active.delete(this);
  }

  step(dt: number) {
    const f = this.f;
    f.dt = dt;
    f.t += dt;
    f.p = clamp(f.p + (f.live ? dt / this.forward : -dt / BACK));
    f.amp += ((this.loop ? 1 : 0) - f.amp) * (1 - Math.exp(-dt / 0.17));
    const k = 1 - Math.exp(-dt / 0.12);
    f.x += (this.tx - f.x) * k;
    f.y += (this.ty - f.y) * k;
    const busy = this.draw(f);
    return this.loop || busy === true || f.amp > 0.004 || f.p !== (f.live ? 1 : 0);
  }
}

/* Drawing helpers */

/** True inside the phone view, where a mouse stands in for a finger. */
export const inPhone = () => window.name === "phone";

export type El = SVGElement & HTMLElement;
export const one = (root: Element, name: string) => root.querySelector<El>(`[data-p="${name}"]`)!;
export const all = (root: Element, name: string) => [...root.querySelectorAll<El>(`[data-p="${name}"]`)];

export const move = (el: El, x: number, y: number, turn = 0, sx = 1, sy = sx) =>
  el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
export const fade = (el: El, v: number) => {
  el.style.opacity = v.toFixed(3);
};
/** Draws a line with pathLength="1" up to v. */
export const trace = (el: El, v: number) => {
  // A finished line is solid, so no hairline gap is left at its end
  el.style.strokeDasharray = v >= 1 ? "none" : "";
  el.style.strokeDashoffset = (1 - v).toFixed(4);
  el.style.visibility = v <= 0.001 ? "hidden" : "";
};
export const num = (el: Element, name: string) => Number(el.getAttribute(`data-${name}`));

/* Falling things: one small canvas per scene, awake only while something moves */

export type Bit = { x: number; y: number; vx: number; vy: number; a: number; va: number; s: number; life: number; max: number; k: number; c: string };

export class Bits {
  private g: CanvasRenderingContext2D;
  private list: Bit[] = [];
  private due = 0;
  w = 0;
  h = 0;

  constructor(
    private el: HTMLCanvasElement,
    private paint: (g: CanvasRenderingContext2D, b: Bit) => void,
    private opts: { gravity?: number; drag?: number; sway?: number } = {},
  ) {
    this.g = el.getContext("2d")!;
  }

  private fit() {
    const w = this.el.offsetWidth;
    const h = this.el.offsetHeight;
    const d = Math.min(2, devicePixelRatio || 1);
    if (this.el.width !== Math.round(w * d) || this.el.height !== Math.round(h * d)) {
      this.el.width = Math.round(w * d);
      this.el.height = Math.round(h * d);
    }
    this.w = w;
    this.h = h;
    this.g.setTransform(d, 0, 0, d, 0, 0);
  }

  add(b: Partial<Bit>) {
    if (this.list.length > 160) return;
    const max = b.max ?? 1.6;
    this.list.push({ x: 0, y: 0, vx: 0, vy: 0, a: Math.random() * 7, va: (Math.random() - 0.5) * 6, s: 8, k: Math.random(), c: "#000", ...b, life: 0, max });
  }

  /** A steady trickle, whatever the frame rate. */
  every(dt: number, perSecond: number, make: () => Partial<Bit>) {
    this.due += dt * perSecond;
    while (this.due >= 1) {
      this.due--;
      this.add(make());
    }
  }

  step(dt: number, t: number) {
    if (!this.list.length) {
      if (this.w) this.g.clearRect(0, 0, this.w, this.h);
      this.w = 0;
      return false;
    }
    this.fit();
    const { gravity = 0, drag = 0, sway = 0 } = this.opts;
    this.g.clearRect(0, 0, this.w, this.h);
    const slow = Math.exp(-drag * dt);
    this.list = this.list.filter((b) => (b.life += dt) < b.max);
    for (const b of this.list) {
      b.vy = b.vy * slow + gravity * dt;
      b.vx = b.vx * slow + Math.sin(t * 2.4 + b.k * 9) * sway * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
      const left = 1 - b.life / b.max;
      this.g.globalAlpha = clamp(Math.min(b.life * 9, left * 3));
      this.g.save();
      this.g.translate(b.x, b.y);
      this.g.rotate(b.a);
      this.paint(this.g, b);
      this.g.restore();
    }
    return true;
  }

  size() {
    if (!this.w) this.fit();
    return [this.w, this.h] as const;
  }
}

export const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
