/** Small things that several of the scenes share, drawn with the hero's line. */
import { c, f1, Marigolds, pen } from "../../art";

export const line = { ...pen, strokeWidth: 1.7 } as const;
export const thin = { ...pen, strokeWidth: 1.1 } as const;

/** A wall or floor, wide enough for the widest window. */
export const Ground = ({ y = -20, to = 1200, fill, edge }: { y?: number; to?: number; fill: string; edge?: boolean }) => (
  <>
    <path d={`M-300 ${y}H1020V${to}H-300Z`} fill={fill} />
    {edge && <path d={`M-300 ${y}H1020`} {...line} />}
  </>
);

/** The same thing on both sides, mirrored about the middle of the scene. */
export const Both = ({ children }: { children: React.ReactNode }) => (
  <>
    <g>{children}</g>
    <g transform="translate(720 0) scale(-1 1)">{children}</g>
  </>
);

/** A strip of cloth with a scalloped lower edge. */
export function Fringe({ x, y, w, h, n, d, fill, trim = c.gold }: { x: number; y: number; w: number; h: number; n: number; d: number; fill: string; trim?: string }) {
  const s = f1(w / n);
  const lobes = (r: number) => `a${s / 2} ${r} 0 0 1 ${-s} 0`.repeat(n);
  return (
    <>
      <path d={`M${x} ${y}H${x + s * n}V${y + h}${lobes(d)}Z`} fill={fill} {...line} />
      <path d={`M${x + s * n} ${y + h - 6}${lobes(d)}`} stroke={trim} strokeWidth="2.4" />
    </>
  );
}

/** A flower seen from the front: two rows of petals, like the one on the hero's arch. */
export function Bloom({ x, y, r, fill, inner = c.soft, turn = 0 }: { x: number; y: number; r: number; fill: string; inner?: string; turn?: number }) {
  const petal = (l: number, w: number) =>
    `M0 0C${f1(-w)} ${f1(-l * 0.35)} ${f1(-w)} ${f1(-l * 0.98)} ${f1(-w * 0.18)} ${f1(-l)}L0 ${f1(-l * 0.93)}L${f1(w * 0.18)} ${f1(-l)}C${f1(w)} ${f1(-l * 0.98)} ${f1(w)} ${f1(-l * 0.35)} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={petal(r, r * 0.62)} fill={fill} {...thin} />
          <path d={`M0 ${f1(-r * 0.45)}V${f1(-r * 0.76)}`} {...thin} opacity=".5" />
        </g>
      ))}
      {[30, 102, 174, 246, 318].map((a) => (
        <path key={a} transform={`rotate(${a})`} d={petal(r * 0.56, r * 0.36)} fill={inner} {...thin} strokeWidth="0.9" />
      ))}
      <circle r={f1(r * 0.17)} fill={c.gold} {...thin} strokeWidth="0.9" />
    </g>
  );
}

/** One leaf, pointing up from its stalk. */
export const Leaf = ({ x, y, l, a, fill = c.leaf }: { x: number; y: number; l: number; a: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0 0C${f1(-l * 0.34)} ${f1(-l * 0.3)} ${f1(-l * 0.26)} ${f1(-l * 0.78)} 0 ${-l}C${f1(l * 0.26)} ${f1(-l * 0.78)} ${f1(l * 0.34)} ${f1(-l * 0.3)} 0 0Z`} fill={fill} {...thin} />
    <path d={`M0 -3V${f1(-l * 0.74)}`} {...thin} strokeWidth="0.8" opacity=".6" />
  </g>
);

/** A short string of marigolds that ends in a leaf. */
export const Drop = ({ x, y, n, r = 7 }: { x: number; y: number; n: number; r?: number }) => {
  const s = r * 1.72;
  const end = f1(y + (n - 1) * s + r * 0.8);
  return (
    <>
      <path d={`M${x} ${end}q${-r * 0.95} ${r * 1.5} 0 ${r * 2.9}q${r * 0.95} ${-r * 1.4} 0 ${-r * 2.9}Z`} fill={c.leaf} {...thin} />
      <Marigolds r={r} at={Array.from({ length: n }, (_, i) => [x, y + i * s])} />
    </>
  );
};

/** A flame, standing on x, y. */
export const Flame = ({ x, y, h = 20 }: { x: number; y: number; h?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 20})`}>
    <path d="M0 0C-8 -4 -7 -12 0 -20C7 -12 8 -4 0 0Z" fill={c.gold} {...thin} />
    <path d="M0 -2C-3.4 -4 -3 -8 0 -12C3 -8 3.4 -4 0 -2Z" fill={c.butter} />
  </g>
);

/** A clay lamp. */
export const Diya = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Flame x={0} y={-11} h={19} />
    <path d="M-18 -12C-8 -7 8 -7 18 -12C17 -3 9 2 0 2C-9 2 -17 -3 -18 -12Z" fill={c.coral} {...thin} />
    <path d="M-13 -6.5C-5 -3 5 -3 13 -6.5" stroke={c.butter} strokeWidth="1.6" strokeLinecap="round" />
  </g>
);
