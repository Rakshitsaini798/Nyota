import { num, type El } from "./engine";
import { lerp, rope } from "./geom";

/** Hangs a garland: `open` drops it from gathered to full, `sway` swings it. */
export function garland(el: El) {
  const [ax, ay, bx, by, sag, rest] = ["ax", "ay", "bx", "by", "sag", "rest"].map((k) => num(el, k));
  const kids = [...el.children];
  const n = kids.length - 1;
  return (open: number, sway: number, t: number, phase = 0) => {
    kids.forEach((k, i) => {
      const u = i / n;
      const m = 4 * u * (1 - u);
      const [x, y] = rope(ax, ay, bx, by, sag * lerp(rest, 1, open), u);
      const dx = Math.sin(t * 2.3 + phase + u * 1.3) * sway * m;
      const dy = Math.cos(t * 1.9 + phase) * sway * 0.22 * m;
      k.setAttribute("transform", `translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)})`);
    });
  };
}

/** A straight hanging string of flowers. */
export function strand(el: El, rest = 0.42) {
  const [x0, y0, gap] = ["x", "y", "gap"].map((k) => num(el, k));
  const kids = [...el.children];
  return (open: number, sway: number, t: number, phase = 0) => {
    kids.forEach((k, i) => {
      const x = x0 + Math.sin(t * 2 + phase - i * 0.16) * sway * Math.pow(i / kids.length, 1.4);
      const y = y0 + i * gap * lerp(rest, 1, open);
      k.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    });
  };
}

/** Remembers a painted patch's own strength, then lets it bloom from there. */
export function wash(el: El) {
  const base = Number(el.style.opacity || 1);
  return (v: number, gain = 1.7, grow = 0.1) => {
    el.style.opacity = Math.min(1, base * lerp(1, gain, v)).toFixed(3);
    el.style.transform = `scale(${lerp(1 - grow, 1, v).toFixed(4)})`;
  };
}

export const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim() || "#8e3b4e";
