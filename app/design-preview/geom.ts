/** Pure maths shared by the server drawings and the motion engine. */

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const f1 = (n: number) => Math.round(n * 10) / 10;
export const f2 = (n: number) => Math.round(n * 100) / 100;

/** Repeatable random numbers, so drawings are identical on every render. */
export function rng(seed: number) {
  let a = seed * 2654435761;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The part of a timeline between a and b, as 0 to 1. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const out = (v: number) => 1 - Math.pow(1 - v, 3);
export const inOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
/** Overshoots, then settles. */
export const back = (v: number, s = 1.9) => (v <= 0 ? 0 : v >= 1 ? 1 : 1 + (s + 1) * Math.pow(v - 1, 3) + s * Math.pow(v - 1, 2));
/** Swings past the end and rings down, like a dropped rope. */
export const ring = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : 1 - Math.exp(-5.2 * v) * Math.cos(v * 11) * (1 - v * v));

/** A point on a hanging rope between a and b. */
export function rope(ax: number, ay: number, bx: number, by: number, sag: number, u: number): [number, number] {
  return [lerp(ax, bx, u), lerp(ay, by, u) + 4 * sag * u * (1 - u)];
}

export const TAU = Math.PI * 2;
export const polar = (r: number, deg: number): [number, number] => [
  f1(r * Math.cos((deg * Math.PI) / 180)),
  f1(r * Math.sin((deg * Math.PI) / 180)),
];
