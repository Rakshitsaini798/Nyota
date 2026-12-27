import { f1, foil } from "@/components/art";
import type { Way } from "@/content/photos";
import type { Placed } from "../draft";

/**
 * The frames for photos, drawn with the lines of the hero:
 *   arch     one portrait, in the scalloped arch of the hero
 *   double   the same two arches joined into one, for a photo of both
 *
 * `out` is the outside, `open` the opening, and `hole` the box that a photo has to fill.
 */
export type Form = "arch" | "double";
export type Shape = { w: number; h: number; out: string; open: string; hole: { x: number; y: number; w: number; h: number } };

export const formOf = (way: Way): Form => (way === "each" ? "arch" : "double");

/** Soft lobes from one point to the next. */
const lobes = (points: [number, number][]) =>
  points
    .slice(1)
    .map(([x, y], i) => {
      const r = f1(Math.hypot(x - points[i][0], y - points[i][1]) * 0.56);
      return `A${r} ${r} 0 0 1 ${f1(x)} ${f1(y)}`;
    })
    .join("");
/** Points on an arch, from one angle to another, clockwise. */
const along = (cx: number, cy: number, rx: number, ry: number, n: number, from: number, to: number): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });

// The two arches overlap a little and meet high up, because that is where a couple put their heads together
const left = along(142, 142, 118, 118, 8, 180, 336.2);
const right = along(358, 142, 118, 118, 8, 203.8, 360);

export const shapes: Record<Form, Shape> = {
  arch: {
    w: 260,
    h: 356,
    out: "M2 354V130A128 128 0 0 1 258 130V354Z",
    open: `${foil(23, 25, 214, 329, 9)}Z`,
    hole: { x: 11, y: 12, w: 238, h: 342 },
  },
  double: {
    w: 500,
    h: 356,
    out: "M2 354V142A140 140 0 0 1 250 52.9A140 140 0 0 1 498 142V354Z",
    open: `M24 354V142${lobes(left)}${lobes(right)}V354Z`,
    hole: { x: 11, y: 12, w: 478, h: 342 },
  },
};

/** Where a photo lies behind the opening: it always fills it. `scale` is one pixel of the photo. */
export function lay(form: Form, p: Placed) {
  const { hole } = shapes[form];
  const scale = Math.max(hole.w / p.w, hole.h / p.h) * p.zoom;
  const [w, h] = [p.w * scale, p.h * scale];
  return { x: hole.x - (w - hole.w) * p.x, y: hole.y - (h - hole.h) * p.y, w, h, scale };
}

export const MOST_ZOOM = 3;
const between = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

/** Moves the photo by a distance, in the measures of its frame. It always covers the whole opening. */
export function moved(form: Form, p: Placed, dx: number, dy: number): Placed {
  const { hole } = shapes[form];
  const { w, h } = lay(form, p);
  const part = (at: number, by: number, spare: number) => (spare < 0.5 ? at : between(at - by / spare, 0, 1));
  return { ...p, x: part(p.x, dx, w - hole.w), y: part(p.y, dy, h - hole.h) };
}

/** What is in the middle of the frame stays there. */
export function zoomed(form: Form, p: Placed, to: number): Placed {
  const { hole } = shapes[form];
  const [a, zoom] = [lay(form, p), between(to, 1, MOST_ZOOM)];
  const b = lay(form, { ...p, zoom });
  const part = (at: number, open: number, was: number, is: number) => (is - open < 0.5 ? at : between((((at * (was - open) + open / 2) / was) * is - open / 2) / (is - open), 0, 1));
  return { ...p, zoom, x: part(p.x, hole.w, a.w, b.w), y: part(p.y, hole.h, a.h, b.h) };
}

/** Puts one point of the photo, from 0 to 1, where the eye looks first in the frame: in the middle, and a little above half or under the two arches. */
export function aimed(form: Form, p: Placed, point: { x: number; y: number }): Placed {
  const { hole } = shapes[form];
  const { w, h } = lay(form, p);
  const part = (at: number, whole: number, open: number, want: number) => (whole - open < 0.5 ? 0.5 : between((at * whole - open * want) / (whole - open), 0, 1));
  return { ...p, x: part(point.x, w, hole.w, 0.5), y: part(point.y, h, hole.h, form === "double" ? 0.5 : 0.42) };
}

/** The short side of what is seen of a photo, in its own pixels. Under this it looks soft in a video. */
const SHARP = 600;
export function looksSoft(form: Form, p: Placed) {
  const { hole } = shapes[form];
  return Math.min(hole.w, hole.h) / lay(form, p).scale < SHARP;
}
