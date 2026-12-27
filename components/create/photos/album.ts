import type { Frame } from "@/content/photos";
import { sizeOf } from "./Framed";

/** Places for a few frames: each one's left, top, width and height, as parts of the whole. */
export type Album = { ratio: number; places: { x: number; y: number; w: number; h: number }[] };

/** Frames side by side share a height, frames above each other share a width. A number is the frame itself. */
type Tree = number | { row: Tree[] } | { col: Tree[] };
const ways: Record<number, Tree[]> = {
  1: [0],
  2: [{ row: [0, 1] }, { col: [0, 1] }],
  3: [{ row: [0, { col: [1, 2] }] }, { row: [{ col: [0, 1] }, 2] }, { row: [0, 1, 2] }, { col: [0, { row: [1, 2] }] }, { col: [{ row: [0, 1] }, 2] }, { col: [0, 1, 2] }],
  4: [
    { row: [0, { col: [1, 2] }, 3] },
    { col: [{ row: [0, 3] }, { row: [1, 2] }] },
    { row: [0, 1, 2, 3] },
    { col: [{ row: [0, 1] }, { row: [2, 3] }] },
    { row: [{ col: [0, 1] }, { col: [2, 3] }] },
    { col: [0, { row: [1, 2] }, 3] },
  ],
};
/** More than four: rows of up to three. */
const rows = (n: number): Tree[] => [{ col: Array.from({ length: Math.ceil(n / 3) }, (_, r) => ({ row: Array.from({ length: Math.min(3, n - r * 3) }, (_, i) => r * 3 + i) })) }];

/** The space between two frames, as a part of the width. */
const GAP = 3.2;

/**
 * Arranges frames like a page of an album, as large as they can be in a space of the given shape (width to height).
 * Every frame keeps its own shape, so there is nothing to cut.
 */
export function arrangeAlbum(frames: Frame[], space: number): Album {
  const shapes = frames.map((f) => sizeOf(f)).map(({ w, h }) => w / h);
  // The width of a block is always: a × its height + b
  const line = (t: Tree): { a: number; b: number } => {
    if (typeof t === "number") return { a: shapes[t], b: 0 };
    if ("row" in t) return t.row.map(line).reduce((sum, l) => ({ a: sum.a + l.a, b: sum.b + l.b + GAP }), { a: 0, b: -GAP });
    const parts = t.col.map(line);
    const a = 1 / parts.reduce((sum, l) => sum + 1 / l.a, 0);
    return { a, b: a * (parts.reduce((sum, l) => sum + l.b / l.a, 0) - GAP * (parts.length - 1)) };
  };
  let best: { score: number; album: Album } | undefined;
  for (const way of ways[frames.length] ?? rows(frames.length)) {
    const { a, b } = line(way);
    const height = Math.min((100 - b) / a, 100 / space);
    const width = a * height + b;
    const places: Album["places"] = [];
    const put = (t: Tree, x: number, y: number, h: number) => {
      const l = line(t);
      const w = l.a * h + l.b;
      if (typeof t === "number") places[t] = { x: x / width, y: y / height, w: w / width, h: h / height };
      else if ("row" in t)
        for (const part of t.row) {
          const p = line(part);
          put(part, x, y, h);
          x += p.a * h + p.b + GAP;
        }
      else
        for (const part of t.col) {
          const p = line(part);
          const own = (w - p.b) / p.a;
          put(part, x, y, own);
          y += own + GAP;
        }
    };
    put(way, 0, 0, height);
    // Large frames, and none of them tiny
    const sides = places.map((p) => Math.sqrt(p.w * width * p.h * height));
    const score = sides.reduce((sum, n) => sum + n, 0) + Math.min(...sides);
    if (!best || score > best.score) best = { score, album: { ratio: width / height, places } };
  }
  return best!.album;
}
