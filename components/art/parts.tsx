/**
 * The shared pieces every Nyota illustration is made from: fine ink outlines,
 * like the bird, over flat fills. Colours come from CSS variables so one
 * drawing can sit on white, a tint or a strong band.
 *
 *   --line  outlines      --stem  free-standing lines
 *   --a1    main colour   --a2    its light partner
 *   --a3    accent        --a4    the accent's light partner
 *   --leaf  leaves        --paper light areas
 */
import type { ReactNode } from "react";

export type Point = readonly [number, number];

const r2 = (v: number) => Math.round(v * 100) / 100;
const polar = (r: number, deg: number): Point => [
  r2(r * Math.cos((deg * Math.PI) / 180)),
  r2(r * Math.sin((deg * Math.PI) / 180)),
];

/** A circle with a petalled edge. */
export function scallopPath(r: number, count: number, turn = 0) {
  const pts = Array.from({ length: count }, (_, i) => polar(r, turn + (i * 360) / count));
  const a = r2(r * Math.sin(Math.PI / count) * 1.08);
  return `M${pts[0].join(" ")}${pts
    .map((_, i) => `A${a} ${a} 0 0 1 ${pts[(i + 1) % count].join(" ")}`)
    .join("")}Z`;
}

type Placed = { x: number; y: number; r: number; turn?: number };

export function Marigold({ x, y, r, turn = 0, fill = "var(--a3)", heart = "var(--a4)" }: Placed & { fill?: string; heart?: string }) {
  const small = r < 14;
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--line)" strokeWidth={small ? 1.2 : 1.6} strokeLinejoin="round">
      <path d={scallopPath(r * 0.88, small ? 9 : 14, turn)} fill={fill} />
      {!small && <path d={scallopPath(r * 0.62, 11, turn + 12)} fill={fill} />}
      <path d={scallopPath(r * (small ? 0.42 : 0.37), small ? 6 : 8, turn + 5)} fill={heart} />
    </g>
  );
}

/** Layered open flower, somewhere between a peony and a lotus from above. */
export function Peony({ x, y, r, turn = 0, fill = "var(--a1)", inner = "var(--a2)" }: Placed & { fill?: string; inner?: string }) {
  const petal = (l: number, w: number) =>
    `M0 0C${r2(-w)} ${r2(-l * 0.3)} ${r2(-w * 1.05)} ${r2(-l * 0.92)} 0 ${r2(-l)}C${r2(w * 1.05)} ${r2(-l * 0.92)} ${r2(w)} ${r2(-l * 0.3)} 0 0Z`;
  const ring = (n: number, l: number, w: number, off: number, f: string) =>
    Array.from({ length: n }, (_, i) => (
      <path key={`${l}-${i}`} d={petal(l, w)} fill={f} transform={`rotate(${r2(off + (i * 360) / n)})`} />
    ));
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} stroke="var(--line)" strokeWidth={r < 20 ? 1.2 : 1.6} strokeLinejoin="round">
      {ring(8, r, r * 0.42, 0, fill)}
      {ring(6, r * 0.68, r * 0.32, 20, inner)}
      <path d={scallopPath(r * 0.2, 7)} fill="var(--a3)" />
    </g>
  );
}

/** Five-petalled jasmine. */
export function Jasmine({ x, y, r, turn = 0, fill = "var(--paper)" }: Placed & { fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} stroke="var(--line)" strokeWidth={r < 14 ? 1.2 : 1.5} strokeLinejoin="round">
      {[0, 72, 144, 216, 288].map((d) => (
        <ellipse key={d} cx="0" cy={r2(-r * 0.6)} rx={r2(r * 0.34)} ry={r2(r * 0.44)} fill={fill} transform={`rotate(${d})`} />
      ))}
      <circle r={r2(r * 0.2)} fill="var(--a3)" />
    </g>
  );
}

/** Lotus seen from the side. */
export function Lotus({ x, y, r, fill = "var(--a1)", inner = "var(--a2)" }: Placed & { fill?: string; inner?: string }) {
  const p = (l: number, w: number) => `M0 0C${r2(-w)} ${r2(-l * 0.35)} ${r2(-w * 0.75)} ${r2(-l * 0.72)} 0 ${r2(-l)}C${r2(w * 0.75)} ${r2(-l * 0.72)} ${r2(w)} ${r2(-l * 0.35)} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--line)" strokeWidth="1.5" strokeLinejoin="round">
      {[-74, 74].map((d) => <path key={d} d={p(r, r * 0.3)} fill={fill} transform={`rotate(${d})`} />)}
      {[-46, 46].map((d) => <path key={d} d={p(r * 1.04, r * 0.34)} fill={inner} transform={`rotate(${d})`} />)}
      {[-22, 22].map((d) => <path key={d} d={p(r * 1.08, r * 0.36)} fill={fill} transform={`rotate(${d})`} />)}
      <path d={p(r * 1.12, r * 0.38)} fill={inner} />
    </g>
  );
}

export function Leaf({ x, y, l, turn = 0, w = 0.3, fill = "var(--leaf)" }: { x: number; y: number; l: number; turn?: number; w?: number; fill?: string }) {
  const b = r2(l * w);
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} stroke="var(--line)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 0C${-b} ${r2(-l * 0.25)} ${r2(-b * 0.95)} ${r2(-l * 0.7)} 0 ${-l}C${r2(b * 0.95)} ${r2(-l * 0.7)} ${b} ${r2(-l * 0.25)} 0 0Z`} fill={fill} />
      <path d={`M0 0V${r2(-l * 0.72)}`} fill="none" />
    </g>
  );
}

/** Points spaced evenly along a quadratic curve. */
export function along(a: Point, c: Point, b: Point, count: number): Point[] {
  const at = (t: number): Point => [
    (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
    (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
  ];
  const fine = Array.from({ length: 121 }, (_, i) => at(i / 120));
  const len = [0];
  for (let i = 1; i < fine.length; i++) len.push(len[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  return Array.from({ length: count }, (_, i) => {
    const want = (len[120] * i) / (count - 1);
    const k = len.findIndex((v) => v >= want - 1e-6);
    return [r2(fine[k][0]), r2(fine[k][1])] as Point;
  });
}

/** A string of marigolds from a to b, hanging through control point c. */
export function Garland({ a, c, b, r = 10, count, every = 4 }: { a: Point; c: Point; b: Point; r?: number; count: number; every?: number }) {
  return (
    <g>
      <path d={`M${a.join(" ")}Q${c.join(" ")} ${b.join(" ")}`} fill="none" stroke="var(--stem)" strokeWidth="1.4" />
      {along(a, c, b, count).map(([x, y], i) =>
        every && i % every === every - 1 ? (
          <Jasmine key={i} x={x} y={y} r={r * 1.1} turn={i * 20} />
        ) : (
          <Marigold key={i} x={x} y={y} r={r} turn={i * 17} />
        ),
      )}
    </g>
  );
}

/** A straight hanging string, finished with a pair of leaves. */
export function Strand({ x, y, count, r = 10 }: { x: number; y: number; count: number; r?: number }) {
  const gap = r * 1.72;
  const end = r2(y + gap * count);
  return (
    <g>
      <path d={`M${x} ${y}V${end}`} stroke="var(--stem)" strokeWidth="1.4" />
      <Leaf x={x} y={r2(end - r * 0.4)} l={r * 2.5} turn={196} />
      <Leaf x={x} y={r2(end - r * 0.4)} l={r * 2.5} turn={164} />
      {Array.from({ length: count }, (_, i) =>
        i % 4 === 2 ? (
          <Jasmine key={i} x={x} y={r2(y + gap * (i + 0.5))} r={r * 1.1} turn={i * 24} />
        ) : (
          <Marigold key={i} x={x} y={r2(y + gap * (i + 0.5))} r={r} turn={i * 21} />
        ),
      )}
    </g>
  );
}

export function Flame({ x, y, h }: { x: number; y: number; h: number }) {
  const w = r2(h * 0.36);
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--line)" strokeWidth="1.4" strokeLinejoin="round">
      <path d={`M0 0C${-w * 1.3} ${r2(-h * 0.12)} ${-w} ${r2(-h * 0.55)} 0 ${-h}C${w} ${r2(-h * 0.55)} ${w * 1.3} ${r2(-h * 0.12)} 0 0Z`} fill="var(--flame)" />
    </g>
  );
}

/** Clay lamp. */
export function Diya({ x, y, w }: { x: number; y: number; w: number }) {
  const h = r2(w / 2);
  return (
    <g>
      <Flame x={x} y={y - 1} h={w * 0.62} />
      <g transform={`translate(${x} ${y})`} stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round">
        <path d={`M${-h} 0C${r2(-h * 0.8)} ${r2(h * 0.75)} ${r2(-h * 0.35)} ${r2(h * 0.8)} 0 ${r2(h * 0.8)}S${r2(h * 0.8)} ${r2(h * 0.75)} ${h} 0Z`} fill="var(--a1)" />
        <ellipse rx={h} ry={r2(h * 0.2)} fill="var(--a2)" />
      </g>
    </g>
  );
}

/** Peacock feather from a base, bending through c, to its eye at tip. */
export function Feather({ base, c, tip, size = 1 }: { base: Point; c: Point; tip: Point; size?: number }) {
  const pts = along(base, c, tip, 26);
  const deg = (Math.atan2(tip[1] - c[1], tip[0] - c[0]) * 180) / Math.PI + 90;
  const drop = (h: number, w: number) => `M0 ${r2(h * 0.55)}C${r2(-w)} ${r2(h * 0.3)} ${r2(-w)} ${r2(-h * 0.45)} 0 ${r2(-h * 0.5)}C${r2(w)} ${r2(-h * 0.45)} ${r2(w)} ${r2(h * 0.3)} 0 ${r2(h * 0.55)}Z`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g fill="none" stroke="var(--stem)" strokeWidth="1.3">
        <path d={`M${base.join(" ")}Q${c.join(" ")} ${tip.join(" ")}`} strokeWidth="1.8" />
        {pts.slice(9, 25).map(([x, y], i) => {
          const [nx, ny] = pts[Math.min(i + 10, 25)];
          const a = Math.atan2(ny - y, nx - x);
          const l = (13 + i * 0.7) * size;
          return [-0.75, 0.75].map((s) => (
            <path
              key={`${i}${s}`}
              d={`M${x} ${y}Q${r2(x + Math.cos(a + s * 1.3) * l * 0.6)} ${r2(y + Math.sin(a + s * 1.3) * l * 0.6)} ${r2(x + Math.cos(a + s) * l)} ${r2(y + Math.sin(a + s) * l)}`}
            />
          ));
        })}
      </g>
      <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${r2(deg)}) scale(${size})`} stroke="var(--line)" strokeWidth={r2(1.5 / size)}>
        <path d={drop(64, 27)} fill="var(--a1)" />
        <path d={drop(46, 19)} fill="var(--a2)" transform="translate(0 3)" />
        <path d={drop(28, 13)} fill="var(--a3)" transform="translate(0 6)" />
        <circle cy="7" r="4.5" fill="var(--a1)" />
      </g>
    </g>
  );
}

export function Art({ children, label, className = "", box = "0 0 400 400" }: { children: ReactNode; label?: string; className?: string; box?: string }) {
  return (
    <svg viewBox={box} fill="none" className={className} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label}>
      {children}
    </svg>
  );
}
