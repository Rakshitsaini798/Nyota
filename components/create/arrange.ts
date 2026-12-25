import type { Template } from "@/content/templates";

/**
 * Puts upright and wide videos together so that every row is full.
 *
 * On a wide screen a row has six parts. A wide video takes four, next to an upright one with two.
 * Three upright ones fill a row, or two larger ones with three parts each, and a wide one can have a row to itself.
 * On a narrow screen there are two columns: uprights go side by side and wide ones across.
 * An upright one left alone lies across its row, with its name beside it.
 */
export type Place = { template: Template; parts: 2 | 3 | 4 | 6; alone?: true; last?: true };

export function arrange(list: Template[]): Place[] {
  const wide = list.filter((t) => t.shape === "16:9");
  const tall = list.filter((t) => t.shape === "9:16");

  // How many wide ones to pair with an upright one, so that the uprights that are left fill their rows
  const cost = (pairs: number) => [0, 2, 1][(tall.length - pairs) % 3];
  let pairs = Math.min(wide.length, tall.length);
  for (let p = pairs - 1; p >= 0; p--) if (cost(p) < cost(pairs)) pairs = p;

  const mixed: Place[][] = [];
  const three: Place[][] = [];
  while (mixed.length < pairs) {
    const row: Place[] = [
      { template: tall.shift()!, parts: 2 },
      { template: wide.shift()!, parts: 4 },
    ];
    // The upright one on the left, then on the right
    mixed.push(mixed.length % 2 ? row.reverse() : row);
  }
  while (tall.length) {
    const n = tall.length === 4 || tall.length === 2 ? 2 : Math.min(3, tall.length);
    three.push(tall.splice(0, n).map((template) => ({ template, parts: n === 1 ? 6 : n === 2 ? 3 : 2, ...(n === 1 && { alone: true }) })));
  }
  const whole: Place[][] = wide.map((template) => [{ template, parts: 6 }]);

  // One kind of row after the other, so the page has a rhythm
  const rows: Place[][] = [];
  while (mixed.length || three.length || whole.length) for (const kind of [mixed, three, whole]) if (kind.length) rows.push(kind.shift()!);
  const places = rows.flat();

  // In two columns, an odd number of uprights leaves the last one alone
  const uprights = places.filter((p) => p.template.shape === "9:16");
  if (uprights.length % 2) uprights.at(-1)!.last = true;
  return places;
}
