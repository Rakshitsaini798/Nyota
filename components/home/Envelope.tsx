import type { ReactNode } from "react";
import { Art, c, f1, pen } from "../art";

/** The uneven edge of pressed wax: soft lobes, no two alike, joined in one smooth line. */
const wax = (() => {
  const r = [66, 59, 64, 60, 67, 58, 65, 60, 63, 58, 67, 60, 65, 59];
  const p = r.map((d, i) => [Math.cos((Math.PI * 2 * i) / r.length) * d, Math.sin((Math.PI * 2 * i) / r.length) * d]);
  const at = (i: number) => p[(i + p.length) % p.length];
  const pull = (a: number[], b: number[], c: number[], k: number) => `${f1(a[0] + (c[0] - b[0]) * k)} ${f1(a[1] + (c[1] - b[1]) * k)}`;
  return `M${p[0].map(f1).join(" ")}${p
    .map(
      (_, i) =>
        `C${pull(at(i), at(i - 1), at(i + 1), 0.18)} ${pull(at(i + 1), at(i), at(i + 2), -0.18)} ${at(i + 1)
          .map(f1)
          .join(" ")}`,
    )
    .join("")}Z`;
})();

const star = (x: number, y: number, s: number) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -20Q14 0 0 20Q-14 0 0 -20ZM-20 0Q0 -14 20 0Q0 14 -20 0Z" fill={c.gold} />;

/** The hero's invitation, closed. The seal is its own piece, because it lands last. `children` lie on top of it. */
export const Envelope = ({ children }: { children?: ReactNode }) => (
  <Art box="0 0 600 420">
    <rect x="2" y="2" width="596" height="416" rx="9" fill={c.deep} {...pen} strokeWidth="2.4" />
    <path d="M16 30V404H584V30" stroke={c.gold} strokeWidth="3" />
    <path d="M4 415L262 206H338L596 415" fill={c.deep} {...pen} />
    <path d="M36 404L268 216H332L564 404Z" fill={c.deep} stroke={c.gold} strokeWidth="3" strokeLinejoin="round" />
    {star(82, 226, 1.35)}
    {star(518, 226, 1.35)}
    <path d="M2 11Q2 2 11 2H589Q598 2 598 11L336 246Q300 276 264 246Z" fill={c.wine} {...pen} strokeWidth="2.4" />
    <path d="M30 17H570L327 234Q300 256 273 234Z" stroke={c.gold} strokeWidth="3" strokeLinejoin="round" />
    <g className="seal">
      <g transform="translate(300 236)">
        <path d={wax} fill={c.gold} {...pen} strokeWidth="2.4" />
        <circle r="44" fill={c.butter} {...pen} strokeWidth="1.6" />
        <path d="M-13 -21L23 0L-13 21Z" fill={c.line} stroke={c.line} strokeWidth="5" strokeLinejoin="round" />
      </g>
    </g>
    {children}
  </Art>
);
