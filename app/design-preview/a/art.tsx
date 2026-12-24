/** World A: loose ink lines over watercolour. Colour never quite meets the line. */
import type { CSSProperties, ReactNode } from "react";
import { f1, polar, rng, rope, TAU } from "../geom";

export const hues = ["rosewood", "peacock", "marigold", "plum", "terracotta", "leaf"] as const;
export type Hue = (typeof hues)[number];

const ink = { fill: "none", stroke: "var(--ink)", strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;
const g = (hue: Hue) => `url(#a-g-${hue})`;

/** A painted patch. The shape is a mask, so any colour can be used. */
export function Wash({ shape, hue, style, className = "", part }: { shape: "round" | "wide" | "tall" | "splash" | "stroke"; hue: string; style?: CSSProperties; className?: string; part?: string }) {
  return <span aria-hidden="true" data-p={part} className={`a-wash a-wash-${shape} ${className}`} style={{ backgroundColor: `var(--color-${hue}, ${hue})`, ...style }} />;
}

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
            <path d={d} fill={g(hue)} transform={`translate(${f1((r() - 0.5) * 4)} ${f1(r() * 3)}) scale(1.03)`} />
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
            <stop offset="0" stopColor={`var(--color-${h})`} stopOpacity=".78" />
            <stop offset=".34" stopColor={`var(--color-${h})`} stopOpacity=".34" />
            <stop offset=".72" stopColor={`var(--color-${h})`} stopOpacity=".15" />
            <stop offset="1" stopColor={`var(--color-${h})`} stopOpacity=".5" />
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
            <circle r="96" cx="4" cy="3" fill={g(h)} />
            <circle r="62" cx="-4" cy="3" fill={g(h)} />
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
          <path d={leaf} fill={g("leaf")} transform="translate(3 2)" />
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

/** A flower string whose sag is set by the engine. Drawn here in its resting, gathered pose. */
export function Garland({ a, b, sag, rest, n, r, part = "garland" }: { a: [number, number]; b: [number, number]; sag: number; rest: number; n: number; r: number; part?: string }) {
  const q = rng(n + Math.round(a[0]));
  return (
    <g data-p={part} data-ax={a[0]} data-ay={a[1]} data-bx={b[0]} data-by={b[1]} data-sag={sag} data-rest={rest}>
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = rope(...a, ...b, sag * rest, i / (n - 1));
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
            <use href={i % 4 === 2 ? "#a-star" : i % 5 === 3 ? "#a-mini-terracotta" : "#a-mini-marigold"} transform={`rotate(${Math.round(q() * 360)}) scale(${((r * (0.86 + q() * 0.3)) / 100).toFixed(3)})`} />
          </g>
        );
      })}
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

const Fx = ({ className = "" }: { className?: string }) => <canvas data-p="fx" aria-hidden="true" className={`a-fx ${className}`} />;

/* ---------- The six occasions ---------- */

export function Weddings() {
  return (
    <>
      <Wash shape="wide" hue="rosewood" part="wash" style={{ left: "-6%", top: "14%", width: "108%", opacity: 0.34 }} />
      <Wash shape="round" hue="marigold" part="wash" style={{ left: "48%", top: "-12%", width: "56%", opacity: 0.5 }} />
      <Svg box="0 0 1000 800">
        <Ink d="M118 800C128 560 120 330 150 96M146 800C152 560 146 330 170 100" />
        <Ink d="M868 800C872 560 850 320 838 78M896 800C898 560 874 330 858 80" />
        <Ink d="M120 640C134 632 142 630 150 634M122 520C132 512 142 510 150 514M126 400C136 392 146 390 152 394M130 280C140 274 150 272 158 276M874 640C884 630 892 630 898 636M868 520C878 512 886 510 892 516M862 400C870 392 878 392 884 398M854 280C862 272 870 272 876 278" w={1} />
        <Ink d="M140 100C300 -34 690 -48 862 80" />
        <Ink d="M146 118C310 -8 680 -22 856 98" />
        <Ink d="M160 112C240 170 330 150 380 40C470 150 560 150 640 34C700 150 790 160 846 96" w={1.1} op={0.8} />
        <Ink d="M160 118C196 220 176 330 150 420M168 116C214 230 204 340 176 452M846 104C806 210 826 320 856 412M838 104C786 220 796 340 828 446" w={1} op={0.7} />
        <g data-p="far">
          <Garland a={[166, 112]} b={[505, 26]} sag={250} rest={0.34} n={19} r={21} />
          <Garland a={[505, 26]} b={[842, 92]} sag={210} rest={0.34} n={18} r={21} />
          <Garland a={[300, 28]} b={[718, 20]} sag={330} rest={0.05} n={23} r={17} />
        </g>
        {[
          [190, 120, 11, 26],
          [224, 108, 7, 20],
          [820, 100, 12, 26],
          [786, 84, 8, 20],
        ].map(([x, y, n, r]) => (
          <g key={x} data-p="strand" data-x={x} data-y={y} data-gap={r * 1.62}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i} transform={`translate(${x} ${f1(y + i * r * 1.62 * 0.42)})`}>
                <use href={i === n - 1 ? "#a-bud" : i % 3 === 1 ? "#a-star" : "#a-mini-marigold"} transform={`rotate(${i === n - 1 ? 180 : (i * 47) % 360}) scale(${(r / 100).toFixed(2)})`} />
              </g>
            ))}
          </g>
        ))}
        <g transform="translate(26 -104)">
        {/* The fire at the centre of it all */}
        <Ink d="M420 742L446 676H590L612 742ZM404 770H628L612 742H420ZM460 676C470 660 566 660 576 676M438 708H600" />
        <g data-p="fire">
          <path d="M518 664C470 640 484 590 512 566C510 594 536 592 534 560C566 590 572 642 518 664Z" fill={g("terracotta")} transform="translate(0 0)" style={{ fill: "var(--color-marigold)" }} opacity=".5" />
          <Ink d="M518 664C470 640 484 590 512 566C510 594 536 592 534 560C566 590 572 642 518 664ZM518 658C500 644 506 622 520 608C536 624 536 646 518 658Z" />
        </g>
        </g>
        <F k="leaf" x={128} y={118} r={86} turn={-96} />
        <F k="leaf" x={120} y={90} r={74} turn={-52} />
        <F k="leaf" x={176} y={70} r={70} turn={28} />
        <F k="poppy-rosewood" x={142} y={96} r={98} part="bloom" />
        <F k="star" x={232} y={62} r={36} part="bloom" />
        <F k="daisy" x={66} y={190} r={42} part="bloom" />
        <F k="leaf" x={870} y={90} r={92} turn={92} />
        <F k="leaf" x={862} y={64} r={74} turn={44} />
        <F k="leaf" x={888} y={118} r={70} turn={136} />
        <F k="poppy-terracotta" x={862} y={78} r={82} turn={30} part="bloom" />
        <F k="poppy-rosewood" x={948} y={160} r={56} turn={80} part="bloom" />
        <F k="star" x={784} y={40} r={32} part="bloom" />
      </Svg>
      <Fx />
    </>
  );
}

function Panel({ side }: { side: 1 | -1 }) {
  return (
    <g data-p="door" data-side={side} transform={`translate(${side < 0 ? 132 : 368} 0)`}>
      <g transform={side < 0 ? undefined : "scale(-1 1)"}>
        <path d="M0 250C0 190 40 150 118 128V600H0Z" fill="#fff" />
        <path d="M0 250C0 190 40 150 118 128V600H0Z" fill="var(--color-terracotta)" opacity=".42" transform="translate(-2 2)" />
        <Ink d="M0 250C0 190 40 150 118 128V600H0ZM16 262C18 220 50 190 102 172V330H16ZM16 350H102V470H16ZM16 490H102V584H16Z" />
        <Ink d="M59 206C44 232 44 268 59 300C74 268 74 232 59 206ZM36 378L59 362L82 378V440L59 456L36 440ZM59 378V440M36 409H82" w={1} op={0.8} />
        <circle cx="106" cy="412" r="6" fill="var(--color-marigold)" stroke="var(--ink)" strokeWidth="1.2" />
      </g>
    </g>
  );
}

const band = "M-92 0A92 92 0 1 1 92 0A92 92 0 1 1 -92 0Z";
const inner = "M-76 1A76 75 0 1 1 76 -1A76 77 0 1 1 -76 1Z";
function Band() {
  return (
    <>
      <circle r="84" stroke="#fff" strokeWidth="17" />
      <circle r="85" stroke="var(--color-marigold)" strokeWidth="15" opacity=".62" cx="1.5" cy="1.5" />
      <Ink d={band} w={1.5} />
      <Ink d={inner} w={1.2} />
      <Ink d="M-62 -58A85 85 0 0 1 -20 -83M66 52A85 85 0 0 1 34 78" w={0.9} op={0.6} />
    </>
  );
}

function Feather({ i }: { i: number }) {
  const r = rng(80 + i);
  let barbs = "";
  for (let k = 0; k < 26; k++) {
    const y = -96 - k * 9.4;
    const l = 15 + k * 1.15 + r() * 6;
    barbs += `M0 ${f1(y)}Q${f1(-l * 0.5)} ${f1(y - 4)} ${f1(-l)} ${f1(y - 17 - r() * 6)}M0 ${f1(y)}Q${f1(l * 0.5)} ${f1(y - 4)} ${f1(l)} ${f1(y - 17 - r() * 6)}`;
  }
  return (
    <g data-p="feather" data-to={[-66, -36, -10, 16, 42, 70][i]} transform={`rotate(${[-9, -5, -2, 2, 5, 9][i]}) scale(${[0.86, 0.97, 1.06, 1, 0.94, 0.82][i]})`}>
      <Ink d="M0 0C4 -120 -4 -240 0 -372" w={1.2} />
      <Ink d={barbs} w={0.75} op={0.62} />
      <g transform="translate(0 -372)">
        <path d="M0 40C-44 24 -42 -34 0 -72C42 -34 44 24 0 40Z" fill="var(--color-peacock)" opacity=".42" transform="translate(4 2)" />
        <path d="M0 28C-28 16 -26 -20 0 -42C26 -20 28 16 0 28Z" fill="var(--color-marigold)" opacity=".62" transform="translate(-2 1)" />
        <path d="M0 18C-15 12 -14 -8 0 -16C14 -8 15 12 0 18Z" fill="var(--color-plum)" opacity=".75" />
        <Ink d="M0 40C-44 24 -42 -34 0 -72C42 -34 44 24 0 40ZM0 28C-28 16 -26 -20 0 -42C26 -20 28 16 0 28ZM0 18C-15 12 -14 -8 0 -16C14 -8 15 12 0 18Z" />
      </g>
    </g>
  );
}

export function Engagements() {
  // The short stretch of the first ring that passes over the second
  const [x1, y1] = polar(84, -82);
  const [x2, y2] = polar(84, -24);
  const arc = (r: number) => {
    const p = polar(r, -82);
    const q = polar(r, -24);
    return `M${p.join(" ")}A${r} ${r} 0 0 1 ${q.join(" ")}`;
  };
  return (
    <>
      <Wash shape="tall" hue="peacock" part="wash" style={{ left: "10%", top: "-8%", width: "74%", opacity: 0.44 }} />
      <Svg box="0 0 640 640">
        <g transform="translate(322 566)">
          {[0, 5, 1, 4, 2, 3].map((i) => (
            <Feather key={i} i={i} />
          ))}
        </g>
        <g transform="translate(0 470)">
          <g data-p="ring-a" transform="translate(208 0)">
            <Band />
          </g>
          <g data-p="ring-b" transform="translate(432 0)">
            <Band />
            <g transform="translate(0 -92)">
              <path d="M-26 -30L-15 -46H15L26 -30L0 4Z" fill="var(--color-peacock)" opacity=".3" transform="translate(2 2)" />
              <path d="M-26 -30L-15 -46H15L26 -30L0 4Z" {...ink} style={{ fill: "#fff", fillOpacity: 0.6 }} strokeWidth="1.4" />
              <Ink d="M-26 -30H26M-15 -46L-8 -30L0 4L8 -30L15 -46M-8 -30L0 -46L8 -30" w={1} />
            </g>
          </g>
          <g data-p="ring-over" transform="translate(208 0)">
            <path d={`M${x1} ${y1}A84 84 0 0 1 ${x2} ${y2}`} stroke="#fff" strokeWidth="17" />
            <path d={`M${x1} ${y1}A84 84 0 0 1 ${x2} ${y2}`} stroke="var(--color-marigold)" strokeWidth="15" opacity=".62" />
            <Ink d={arc(92) + arc(76)} w={1.4} />
          </g>
          <g data-p="glint" opacity="0">
            <path d="M0 -30C2 -6 6 -2 30 0C6 2 2 6 0 30C-2 6 -6 2 -30 0C-6 -2 -2 -6 0 -30Z" fill="#fff" stroke="var(--color-marigold)" strokeWidth="1.4" />
          </g>
        </g>
        <F k="bud" x={250} y={588} r={40} turn={-118} />
        <F k="leaf" x={270} y={584} r={48} turn={-84} />
        <F k="leaf" x={372} y={584} r={50} turn={98} />
        <F k="star" x={326} y={578} r={40} part="bloom" />
      </Svg>
      <Fx />
    </>
  );
}

const Flame = ({ x, y, s = 1, hue = "marigold" }: { x: number; y: number; s?: number; hue?: Hue }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-p="flame">
      <circle r="42" cy="-14" fill="url(#a-glow)" />
      <path d="M0 0C-13 -8 -10 -24 1 -38C12 -24 13 -8 0 0Z" fill={`var(--color-${hue})`} opacity=".75" transform="translate(1.5 1)" />
      <Ink d="M0 0C-13 -8 -10 -24 1 -38C12 -24 13 -8 0 0ZM0 -3C-5 -8 -4 -14 0 -20" w={1.2} />
    </g>
  </g>
);

const Glow = () => (
  <defs>
    <radialGradient id="a-glow">
      <stop stopColor="var(--color-marigold)" stopOpacity=".62" />
      <stop offset="1" stopColor="var(--color-marigold)" stopOpacity="0" />
    </radialGradient>
  </defs>
);

export function Birthdays() {
  return (
    <>
      <Wash shape="splash" hue="marigold" part="wash" style={{ left: "-12%", top: "4%", width: "124%", opacity: 0.62 }} />
      <Svg box="0 0 420 440">
        <Glow />
        <Ink d="M74 392C130 408 290 410 352 390C350 404 300 416 212 416C128 416 78 406 74 392ZM196 416C196 430 184 436 170 438H262C246 436 236 430 236 416" />
        <path d="M96 300C150 312 280 312 330 298V388C270 400 150 400 96 390Z" fill="var(--color-rosewood)" opacity=".2" />
        <path d="M132 214C176 224 256 224 296 212V300C250 308 176 308 132 302Z" fill="var(--color-marigold)" opacity=".36" />
        <Ink d="M96 300C150 312 280 312 330 298V388C270 400 150 400 96 390ZM96 300C98 286 116 282 132 280M330 298C328 286 312 282 296 280" />
        <Ink d="M96 300C104 330 122 330 128 306C134 336 158 338 164 309C172 340 194 340 200 311C208 342 232 340 236 311C244 338 266 336 270 308C278 332 300 330 304 304C312 322 326 318 330 298" w={1.1} />
        <Ink d="M132 214C176 224 256 224 296 212V300C250 308 176 308 132 302ZM132 214C130 200 296 198 296 212" />
        <Ink d="M132 246C150 260 160 236 176 252C192 266 202 240 218 254C234 266 244 240 260 252C274 260 284 244 296 246" w={1.1} />
        <F k="star" x={128} y={362} r={15} />
        <F k="star" x={186} y={370} r={18} turn={20} />
        <F k="star" x={246} y={370} r={16} />
        <F k="star" x={302} y={358} r={14} turn={30} />
        {[152, 184, 215, 246, 276].map((x, i) => (
          <g key={x}>
            <Ink d={`M${x - 5} 208L${x - 4} ${152 + (i % 2) * 14}H${x + 5}L${x + 5} 208M${x - 5} 196L${x + 5} 186M${x - 5} 180L${x + 5} 170M${x} ${152 + (i % 2) * 14}V${144 + (i % 2) * 14}`} w={1.2} />
            <Flame x={x} y={144 + (i % 2) * 14} />
          </g>
        ))}
        {/* Ribbons that curl out from the plate */}
        <Ink part="ribbon" d="M74 392C30 380 10 340 44 322C74 308 82 350 50 348C6 344 -8 270 34 250C66 236 76 280 44 278C2 274 0 200 38 184" w={2.2} />
        <Ink part="ribbon" d="M352 390C398 372 412 330 378 316C348 306 344 346 376 344C420 340 432 262 392 246C362 236 354 276 386 274C430 268 426 190 390 172" w={2.2} />
      </Svg>
      <Fx />
    </>
  );
}

/** Paper lanterns and bulbs on one long loose string. */
export function Parties() {
  const string = (u: number): [number, number] => {
    const x = -60 + u * 1520;
    return [x, 60 + Math.sin(u * Math.PI * 2.4 + 0.4) * 34 + 90 * Math.sin(u * Math.PI)];
  };
  const pts = Array.from({ length: 40 }, (_, i) => string(i / 39).map(f1).join(" "));
  const lamps: [number, number, Hue, number][] = [
    [0.075, 64, "plum", 46],
    [0.165, 34, "marigold", 24],
    [0.265, 104, "rosewood", 88],
    [0.365, 40, "peacock", 30],
    [0.455, 66, "marigold", 60],
    [0.555, 128, "plum", 108],
    [0.655, 36, "terracotta", 28],
    [0.74, 78, "peacock", 70],
    [0.83, 44, "rosewood", 34],
    [0.92, 96, "marigold", 80],
  ];
  return (
    <>
      <Wash shape="wide" hue="plum" part="dusk" className="a-dusk" style={{ left: "-10%", top: "-24%", width: "124%", opacity: 0.12 }} />
      <Wash shape="round" hue="marigold" part="spot" className="a-spot" style={{ left: 0, top: 0, width: "34%", opacity: 0 }} />
      <Svg box="0 0 1400 520">
        <Glow />
        <Ink d={`M${pts.join("L")}`} w={1.5} />
        {lamps.map(([u, drop, hue, r], i) => {
          const [x, y] = string(u);
          const ribs = [-0.62, -0.22, 0.22, 0.62].map((k) => `M${f1(k * r * 0.25)} ${f1(-r * 0.94)}Q${f1(k * r * 1.5)} 0 ${f1(k * r * 0.25)} ${f1(r * 0.94)}`).join("");
          return (
            <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
              <g data-p="lamp" data-i={i}>
                <Ink d={`M0 0Q${i % 2 ? 4 : -4} ${drop / 2} 0 ${drop}`} w={1.1} />
                <g transform={`translate(0 ${drop + r})`}>
                  <circle data-p="halo" r={f1(r * 2.1)} fill={`url(#a-halo-${hue})`} opacity="0" />
                  <circle r={f1(r * 0.97)} fill="#fff" />
                  <ellipse data-p="fill" rx={r} ry={f1(r * 0.96)} cx="3" cy="2" fill={`var(--color-${hue})`} opacity=".1" />
                  <Ink d={`M${-r} 0A${r} ${f1(r * 0.96)} 0 1 1 ${r} 0A${r} ${f1(r * 0.96)} 0 1 1 ${-r} 0Z${ribs}M${f1(-r * 0.3)} ${f1(-r * 0.95)}H${f1(r * 0.3)}M${f1(-r * 0.3)} ${f1(r * 0.95)}H${f1(r * 0.3)}`} w={1.2} />
                  {r > 40 && <Ink d={`M0 ${f1(r * 0.96)}V${f1(r * 1.3)}M-4 ${f1(r * 1.3)}L-7 ${f1(r * 1.7)}M0 ${f1(r * 1.3)}V${f1(r * 1.75)}M4 ${f1(r * 1.3)}L7 ${f1(r * 1.7)}`} w={1} />}
                </g>
              </g>
            </g>
          );
        })}
        <defs>
          {hues.map((h) => (
            <radialGradient key={h} id={`a-halo-${h}`}>
              <stop offset=".3" stopColor={`var(--color-${h})`} stopOpacity=".42" />
              <stop offset="1" stopColor={`var(--color-${h})`} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
      </Svg>
    </>
  );
}

export function Housewarmings() {
  return (
    <>
      <Wash shape="tall" hue="terracotta" part="wash" style={{ left: "4%", top: "-4%", width: "92%", opacity: 0.3 }} />
      <Wash shape="round" hue="marigold" part="spill" style={{ left: "-34%", top: "34%", width: "168%", opacity: 0 }} />
      <Svg box="0 0 500 680">
        <Glow />
        <defs>
          <radialGradient id="a-inside" cx=".5" cy=".62" r=".7">
            <stop stopColor="#fff6dc" />
            <stop offset=".5" stopColor="var(--color-marigold)" stopOpacity=".85" />
            <stop offset="1" stopColor="var(--color-terracotta)" stopOpacity=".6" />
          </radialGradient>
        </defs>
        <path data-p="beam" d="M132 600H368L520 700H-20Z" fill="var(--color-marigold)" opacity="0" />
        <path d="M132 250C132 190 172 150 250 128C328 150 368 190 368 250V600H132Z" fill="#fff" />
        <path data-p="inside" d="M132 250C132 190 172 150 250 128C328 150 368 190 368 250V600H132Z" fill="url(#a-inside)" opacity=".25" />
        <Panel side={-1} />
        <Panel side={1} />
        <Ink d="M96 604V250C96 160 150 110 250 74C350 110 404 160 404 250V604M116 604V250C118 176 164 130 250 100C336 130 382 176 384 250V604" />
        <Ink d="M132 250C132 190 172 150 250 128C328 150 368 190 368 250V600H132Z" />
        <Ink d="M70 604H430M56 632H444M42 662H458M70 604L42 662M430 604L458 662" />
        <Ink d="M250 74C236 60 238 44 250 32C262 44 264 60 250 74Z" />
        {/* Mango-leaf toran */}
        {Array.from({ length: 9 }, (_, i) => {
          const [x, y] = rope(110, 214, 390, 214, 34, i / 8);
          return <F key={i} k={i % 2 ? "leaf" : "mini-marigold"} x={x} y={y} r={i % 2 ? 46 : 19} turn={i % 2 ? 180 : i * 40} part="toran" />;
        })}
        {[
          [44, 648, 1.15],
          [456, 648, 1.15],
          [92, 596, 0.8],
          [408, 596, 0.8],
        ].map(([x, y, s]) => (
          <g key={x}>
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-30 -6C-26 16 -12 20 0 20C12 20 26 16 30 -6Z" fill="var(--color-terracotta)" opacity=".5" transform="translate(2 1)" />
              <Ink d="M-30 -6C-26 16 -12 20 0 20C12 20 26 16 30 -6C18 2 -18 2 -30 -6ZM-30 -6C-18 -13 18 -13 30 -6" w={1.3} />
            </g>
            <Flame x={x} y={y - 8 * s} s={s} />
          </g>
        ))}
      </Svg>
      <Fx />
    </>
  );
}

/** A flower whose petals open from a closed bud. */
export function Head({ x, y, r, seed, hue }: { x: number; y: number; r: number; seed: number; hue: Hue }) {
  return (
    <g data-p="head" transform={`translate(${x} ${y}) scale(${(r / 100).toFixed(2)})`}>
      <Ring seed={seed} n={6} l={100} w={48} veins={6} turn={-180} hue={hue} part="petal" />
      <Ring seed={seed + 1} n={5} l={70} w={36} veins={5} turn={-160} hue={hue} part="petal" />
      <g data-p="heart">
        <Stamens seed={seed + 2} n={20} l={30} hue="marigold" />
      </g>
    </g>
  );
}

export function Anniversaries() {
  // Two stems that lean apart, cross twice and end together
  const left = "M300 800C290 700 560 660 566 540C572 430 330 420 332 300C334 210 420 170 430 90";
  const right = "M600 800C612 700 330 660 330 540C330 430 572 420 566 300C562 214 500 180 508 60";
  const sprigs: [Kind, number, number, number, number, number][] = [
    ["leaf", 346, 720, 74, -70, 0.12],
    ["leaf", 560, 716, 78, 64, 0.14],
    ["leaf", 566, 560, 86, 84, 0.36],
    ["leaf", 330, 548, 84, -92, 0.38],
    ["bud", 340, 500, 44, -58, 0.42],
    ["leaf", 334, 316, 90, -104, 0.62],
    ["leaf", 566, 300, 88, 100, 0.64],
    ["bud", 562, 344, 46, 50, 0.6],
    ["star", 296, 420, 34, 0, 0.55],
    ["star", 628, 432, 40, 30, 0.56],
    ["leaf", 402, 180, 66, -44, 0.78],
    ["leaf", 520, 160, 70, 52, 0.8],
  ];
  return (
    <>
      <Wash shape="tall" hue="leaf" part="wash" style={{ left: "14%", top: "6%", width: "62%", opacity: 0.32 }} />
      <Wash shape="splash" hue="rosewood" part="wash" style={{ left: "10%", top: "-22%", width: "66%", opacity: 0.3 }} />
      <Svg box="0 0 900 800">
        <Ink d={left + right} w={1} op={0.32} />
        <Ink d={left} w={2.4} part="stem" />
        <Ink d={right} w={2.4} part="stem" />
        {sprigs.map(([k, x, y, r, turn, at], i) => (
          <F key={i} k={k} x={x} y={y} r={r} turn={turn} part="sprig" data-at={at} />
        ))}
        <F k="poppy-plum" x={300} y={186} r={92} turn={-20} part="sprig" data-at={0.72} />
        <F k="daisy" x={668} y={210} r={72} part="sprig" data-at={0.7} />
        <Head x={424} y={84} r={176} seed={3} hue="rosewood" />
        <Head x={560} y={40} r={136} seed={9} hue="terracotta" />
      </Svg>
      <Fx />
    </>
  );
}
