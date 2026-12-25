import type { Template } from "@/content/templates";
import { colourOf } from "./colours";

/** How the rows of the gallery may look: the space between two videos and the height of a row in pixels, and how many stand side by side. */
type Room = { across: number; gap: number; least: number; best: number; most: number };
export type Rows = { rows: Template[][]; gap: number; most: number };

export const WIDE = 16 / 9;
export const TALL = 9 / 16;

function roomFor(width: number, few: boolean): Room {
  if (width >= 840) return { across: 5, gap: 40, least: 345, best: 405, most: few ? 480 : 440 };
  if (width >= 600) return { across: 4, gap: 40, least: 255, best: 300, most: 400 };
  return { across: 2, gap: 20, least: 170, best: 260, most: 420 };
}

/**
 * Puts the templates in rows that fill the width. In a row every video has the same height and keeps
 * its true shape, so nothing has to be cut or filled up. It looks for the best way to divide them:
 * rows of a pleasant height, with both shapes in each one if that can be done.
 */
export function arrange(list: Template[], width: number): Rows {
  const room = roomFor(width, list.length <= 2);
  const wide = list.filter((t) => t.shape === "16:9");
  const tall = list.filter((t) => t.shape === "9:16");
  const mixed = wide.length > 0 && tall.length > 0;

  /** How far a row with so many wide and tall ones is from ideal. */
  const cost = (w: number, t: number) => {
    const height = (width - room.gap * (w + t - 1)) / (w * WIDE + t * TALL);
    if (height < room.least) return 40 * (room.least / height - 1) + 1;
    // It would become too tall, so it is not made to fill the width
    const open = height > room.most ? 1.4 + 1.6 * (1 - room.most / height) : 0;
    return open + 4 * (Math.min(height, room.most) / room.best - 1) ** 2 + (mixed && !(w && t) ? 0.5 : 0);
  };
  const known = new Map<string, { sum: number; row: [number, number] }>();
  const best = (w: number, t: number): number => {
    if (!w && !t) return 0;
    const key = `${w} ${t}`;
    if (!known.has(key)) {
      let found = { sum: Infinity, row: [w, t] as [number, number] };
      for (let a = 0; a <= Math.min(w, 2); a++)
        for (let b = a ? 0 : 1; b <= Math.min(t, room.across - a); b++) {
          const sum = cost(a, b) + best(w - a, t - b);
          if (sum < found.sum) found = { sum, row: [a, b] };
        }
      known.set(key, found);
    }
    return known.get(key)!.sum;
  };
  best(wide.length, tall.length);

  const sizes: [number, number][] = [];
  for (let w = wide.length, t = tall.length; w || t;) {
    const [a, b] = known.get(`${w} ${t}`)!.row;
    sizes.push([a, b]);
    w -= a;
    t -= b;
  }
  // Rows with both shapes come first. Then wide and tall rows take turns, and one that does not fill the width is the last.
  const kinds: [number, number][][] = [[], [], [], []];
  for (const [w, t] of sizes) kinds[w && t ? 0 : (width - room.gap * (w + t - 1)) / (w * WIDE + t * TALL) > room.most ? 3 : t ? 1 : 2].push([w, t]);
  const [both, talls, wides, open] = kinds;
  const order = [...both, ...Array.from({ length: Math.max(talls.length, wides.length) }, (_, i) => [talls[i], wides[i]]).flat(), ...open].filter((row) => row !== undefined);

  // Neighbours beside and above get different colours
  const rows: Template[][] = [];
  order.forEach(([a, b], n) => {
    // The wide one stands on the left, then on the right, then in the middle
    const at = a === 1 && b ? [0, b, b >> 1][n % 3] : 0;
    const row: Template[] = [];
    for (let i = 0; i < a + b; i++) {
      const pool = (a === 2 ? i % 2 === 0 || !b : a && i === at) && wide.length ? wide : tall.length ? tall : wide;
      const near = [row.at(-1), ...(rows.at(-1) ?? [])].filter((t) => t !== undefined).map((t) => colourOf(t));
      const free = pool.findIndex((t) => !near.includes(colourOf(t)));
      const beside = pool.findIndex((t) => colourOf(t) !== near[0]);
      row.push(pool.splice(free >= 0 ? free : Math.max(0, beside), 1)[0]);
    }
    rows.push(row);
  });
  return { rows, gap: room.gap, most: room.most };
}
