/** World A: small painted flowers, used as details around the film. */
import type { ReactNode } from "react";
import { f1, polar, rng, TAU } from "../geom";

export const hues = ["rosewood", "peacock", "marigold", "plum", "terracotta", "leaf"] as const;
export type Hue = (typeof hues)[number];

const ink = { fill: "none", stroke: "var(--ink)", strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;
const g = (hue: Hue) => `url(#a-g-${hue})`;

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

function Ring({ seed, n, l, w, veins, turn = 0, hue, part }: { seed: number; n: number; l: number; w: number; veins: number; turn?: number; hue: Hue; part?: string }) {
  const r = rng(seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const { d, v } = petal(r, l * (0.92 + r() * 0.16), w * (0.9 + r() * 0.2), veins);
        const a = f1(turn + (i * 360) / n + (r() - 0.5) * 9);
        return (
          <g key={i} data-p={part} data-a={a} transform={`rotate(${a})`}>
            <path d={d} fill="#fffaf4" />
            <path d={d} fill={g(hue)} />
            <path d={d} {...ink} strokeWidth="1.15" />
            {veins > 0 && <path d={v} {...ink} strokeWidth=".6" opacity=".5" />}
          </g>
        );
      })}
    </>
  );
}

function Stamens({ seed, n, l, hue }: { seed: number; n: number; l: number; hue: Hue }) {
  const r = rng(seed);
  const pts = Array.from({ length: n }, () => polar(l * (0.4 + r() * 0.6), r() * 360));
  return (
    <g>
      <circle r={f1(l * 0.7)} fill={g(hue)} />
      <path d={pts.map(([x, y]) => `M0 0Q${f1(x * 0.4 - y * 0.12)} ${f1(y * 0.4 + x * 0.12)} ${x} ${y}`).join("")} {...ink} strokeWidth=".7" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={f1(l * 0.055)} fill={`var(--color-${hue})`} stroke="var(--ink)" strokeWidth=".6" vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  );
}

/** Marigold as a scribble: ruffled loops drawn round and round. */
function ruffle(seed: number, radius: number, waves: number, depth: number) {
  const r = rng(seed);
  const n = waves * 2;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU;
    const k = radius * (i % 2 ? 1 + depth * (0.7 + r() * 0.6) : 1 - depth * (0.5 + r() * 0.5));
    const x = f1(Math.cos(a) * k);
    const y = f1(Math.sin(a) * k);
    if (!i) d = `M${x} ${y}`;
    else {
      const m = a - TAU / n / 2;
      const c = radius * (1 + depth * 0.5);
      d += `Q${f1(Math.cos(m) * c)} ${f1(Math.sin(m) * c)} ${x} ${y}`;
    }
  }
  return d;
}

/** All flowers are drawn once at a radius of 100 and reused. */
export function Defs() {
  const leaf = "M0 0C-26 -30 -30 -72 0 -128C28 -76 26 -32 0 0Z";
  const veins = [-24, -42, -60, -78, -95].map((y) => `M0 ${y}Q-9 ${y - 9} ${-17 + Math.abs(y + 60) / 7} ${y - 13}M0 ${y - 5}Q9 ${y - 14} ${17 - Math.abs(y + 60) / 7} ${y - 19}`).join("");
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {hues.map((h) => (
          <radialGradient key={h} id={`a-g-${h}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="104">
            <stop offset="0" stopColor={`var(--color-${h})`} stopOpacity=".95" />
            <stop offset=".34" stopColor={`var(--color-${h})`} stopOpacity=".78" />
            <stop offset=".72" stopColor={`var(--color-${h})`} stopOpacity=".62" />
            <stop offset="1" stopColor={`var(--color-${h})`} stopOpacity=".85" />
          </radialGradient>
        ))}
        {(["rosewood", "terracotta", "plum"] as const).map((h, k) => (
          <symbol key={h} id={`a-poppy-${h}`} overflow="visible">
            <Ring seed={7 + k} n={5} l={100} w={50} veins={7} hue={h} />
            <Ring seed={17 + k} n={4} l={72} w={38} veins={5} turn={28} hue={h} />
            <Stamens seed={5 + k} n={22} l={30} hue="marigold" />
          </symbol>
        ))}
        {(["marigold", "terracotta"] as const).map((h, k) => (
          <symbol key={h} id={`a-mari-${h}`} overflow="visible">
            <path d={ruffle(31 + k * 9, 96, 17, 0.09)} fill="#fffaf4" />
            <path d={ruffle(31 + k * 9, 96, 17, 0.09)} fill={g(h)} />
            <circle r="30" fill={g(h)} />
            <path d={[96, 80, 63, 46, 30, 14].map((x, i) => ruffle(31 + i + k * 9, x, 17 - i * 2, 0.09 + i * 0.03)).join("")} {...ink} strokeWidth=".95" />
          </symbol>
        ))}
        {(["marigold", "terracotta"] as const).map((h, k) => (
          <symbol key={h} id={`a-mini-${h}`} overflow="visible">
            <path d={ruffle(71 + k, 92, 9, 0.1)} fill="#fff" />
            <path d={ruffle(71 + k, 92, 9, 0.1)} fill={`var(--color-${h})`} opacity=".62" transform="translate(7 5)" />
            <path d={ruffle(71 + k, 92, 9, 0.1) + ruffle(75 + k, 44, 6, 0.16)} {...ink} strokeWidth=".9" />
          </symbol>
        ))}
        <symbol id="a-daisy" overflow="visible">
          <Ring seed={51} n={9} l={98} w={21} veins={2} hue="peacock" />
          <Stamens seed={52} n={12} l={24} hue="marigold" />
        </symbol>
        <symbol id="a-star" overflow="visible">
          <Ring seed={61} n={5} l={96} w={34} veins={3} hue="marigold" />
          <Stamens seed={62} n={7} l={30} hue="rosewood" />
        </symbol>
        <symbol id="a-leaf" overflow="visible">
          <path d={leaf} fill="#fffaf4" />
          <path d={leaf} fill={g("leaf")} />
          <path d={`${leaf}M0 0Q3 -60 0 -122`} {...ink} strokeWidth="1.1" />
          <path d={veins} {...ink} strokeWidth=".6" opacity=".55" />
        </symbol>
        <symbol id="a-bud" overflow="visible">
          <path d="M0 0C-30 -22 -30 -66 0 -96C30 -66 30 -22 0 0Z" fill={g("rosewood")} />
          <path d="M0 0C-30 -22 -30 -66 0 -96C30 -66 30 -22 0 0ZM0 0C-9 -30 -8 -60 0 -96M0 0C12 -28 11 -58 0 -96M-22 -18C-16 -2 -8 4 0 6C8 4 16 -2 22 -18" {...ink} strokeWidth="1.1" />
        </symbol>
      </defs>
    </svg>
  );
}

export type Kind = "mini-marigold" | "poppy-rosewood" | "poppy-terracotta" | "poppy-plum" | "mari-marigold" | "mari-terracotta" | "daisy" | "star" | "leaf" | "bud";

export function F({ k, x, y, r, turn = 0, part, ...data }: { k: Kind; x: number; y: number; r: number; turn?: number; part?: string } & Record<`data-${string}`, string | number>) {
  return (
    <g transform={`translate(${f1(x)} ${f1(y)})`}>
      <g data-p={part} {...data}>
        <use href={`#a-${k}`} transform={`rotate(${f1(turn)}) scale(${(r / 100).toFixed(3)})`} />
      </g>
    </g>
  );
}

/** A line the engine can draw. */
export const Ink = ({ d, w = 1.4, part, op, ...data }: { d: string; w?: number; part?: string; op?: number } & Record<`data-${string}`, string | number>) => (
  <path d={d} {...ink} strokeWidth={w} opacity={op} data-p={part} {...data} {...(part ? { pathLength: 1, strokeDasharray: "1 1", vectorEffect: undefined } : {})} />
);

export function Svg({ box, children, className = "" }: { box: string; children: ReactNode; className?: string }) {
  return (
    <svg viewBox={box} fill="none" aria-hidden="true" className={`block w-full overflow-visible ${className}`}>
      {children}
    </svg>
  );
}

