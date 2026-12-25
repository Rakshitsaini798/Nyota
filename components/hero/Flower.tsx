/** The flower and two leaves at the top of the hero's arch. */
import { c, f1 } from "../art";

const TAU = Math.PI * 2;
const polar = (r: number, deg: number): [number, number] => [f1(r * Math.cos((deg / 360) * TAU)), f1(r * Math.sin((deg / 360) * TAU))];

/** Repeatable random numbers, so drawings are identical on every render. */
function rng(seed: number) {
  let a = seed * 2654435761;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ink = { fill: "none", stroke: c.line, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;

/** One petal pointing up from 0,0: an uneven outline with a notched tip and fine veins. */
function petal(r: () => number, l: number, w: number, veins: number) {
  const j = (n: number, k = 0.12) => f1(n * (1 + (r() - 0.5) * 2 * k));
  const tip = j(l * 0.93, 0.05);
  const d = `M0 0C${j(-w * 0.5)} ${j(-l * 0.2)} ${j(-w * 1.12)} ${j(-l * 0.66)} ${j(-w * 0.52)} ${j(-l * 0.94, 0.05)}C${j(-w * 0.34)} ${j(-l * 1.03, 0.03)} ${j(-w * 0.12)} ${j(-l * 1.02, 0.03)} 0 ${-tip}C${j(w * 0.16)} ${j(-l * 1.04, 0.03)} ${j(w * 0.4)} ${j(-l * 1.01, 0.03)} ${j(w * 0.56)} ${j(-l * 0.92, 0.05)}C${j(w * 1.1)} ${j(-l * 0.62)} ${j(w * 0.46)} ${j(-l * 0.2)} 0 0Z`;
  let v = "";
  for (let i = 0; i < veins; i++) {
    const u = veins === 1 ? 0 : (i / (veins - 1)) * 2 - 1;
    const end = l * (0.86 - Math.abs(u) * 0.16 - r() * 0.14);
    v += `M${f1(u * w * 0.06)} ${f1(-l * (0.1 + r() * 0.08))}Q${f1(u * w * 0.62)} ${f1(-l * 0.44)} ${f1(u * w * (0.62 + r() * 0.1))} ${f1(-end)}`;
  }
  return { d, v };
}

function Ring({ seed, n, l, w, veins, turn = 0, fill }: { seed: number; n: number; l: number; w: number; veins: number; turn?: number; fill: string }) {
  const r = rng(seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const { d, v } = petal(r, l * (0.92 + r() * 0.16), w * (0.9 + r() * 0.2), veins);
        const a = f1(turn + (i * 360) / n + (r() - 0.5) * 9);
        return (
          <g key={i} transform={`rotate(${a})`}>
            <path d={d} fill="#fffaf4" />
            <path d={d} fill={fill} />
            <path d={d} {...ink} strokeWidth="1.15" />
            {veins > 0 && <path d={v} {...ink} strokeWidth=".6" opacity=".5" />}
          </g>
        );
      })}
    </>
  );
}

function Stamens({ seed, n, l }: { seed: number; n: number; l: number }) {
  const r = rng(seed);
  const pts = Array.from({ length: n }, () => polar(l * (0.4 + r() * 0.6), r() * 360));
  return (
    <g>
      <circle r={f1(l * 0.7)} fill="url(#hero-marigold)" />
      <path d={pts.map(([x, y]) => `M0 0Q${f1(x * 0.4 - y * 0.12)} ${f1(y * 0.4 + x * 0.12)} ${x} ${y}`).join("")} {...ink} strokeWidth=".7" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={f1(l * 0.055)} fill="#e5a53a" stroke={c.line} strokeWidth=".6" vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  );
}

const leaf = "M0 0C-26 -30 -30 -72 0 -128C28 -76 26 -32 0 0Z";
const veins = [-24, -42, -60, -78, -95].map((y) => `M0 ${y}Q-9 ${y - 9} ${-17 + Math.abs(y + 60) / 7} ${y - 13}M0 ${y - 5}Q9 ${y - 14} ${17 - Math.abs(y + 60) / 7} ${y - 19}`).join("");

const Leaf = ({ x, turn }: { x: number; turn: number }) => (
  <g transform={`translate(${x} 22) rotate(${turn}) scale(.42)`}>
    <path d={leaf} fill={c.paper} />
    <path d={leaf} fill="url(#hero-leaf)" />
    <path d={`${leaf}M0 0Q3 -60 0 -122`} {...ink} strokeWidth="1.1" />
    <path d={veins} {...ink} strokeWidth=".6" opacity=".55" />
  </g>
);

export const Flower = () => (
  <>
    <defs>
      {[
        ["hero-rose", "#8e3b4e"],
        ["hero-marigold", "#e5a53a"],
        ["hero-leaf", "#4f6b4a"],
      ].map(([id, hue]) => (
        <radialGradient key={id} id={id} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="104">
          <stop offset="0" stopColor={hue} stopOpacity=".95" />
          <stop offset=".34" stopColor={hue} stopOpacity=".78" />
          <stop offset=".72" stopColor={hue} stopOpacity=".62" />
          <stop offset="1" stopColor={hue} stopOpacity=".85" />
        </radialGradient>
      ))}
    </defs>
    <Leaf x={196} turn={-76} />
    <Leaf x={244} turn={76} />
    <g transform="translate(220 22) scale(.34)">
      <Ring seed={7} n={5} l={100} w={50} veins={7} fill="url(#hero-rose)" />
      <Ring seed={17} n={4} l={72} w={38} veins={5} turn={28} fill="url(#hero-rose)" />
      <Stamens seed={5} n={22} l={30} />
    </g>
  </>
);
