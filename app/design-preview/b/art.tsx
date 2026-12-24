/** World B: everything is cut from paper. No outlines, scissor-faceted edges, hard shadows, printed sheets. */
import type { ReactNode } from "react";
import { f1, polar, rng, rope } from "../geom";

export const paper = {
  cream: "#fff3da",
  pink: "#e0486c",
  blush: "#f9b7b5",
  rose: "#8e3b4e",
  gold: "#f2a81d",
  lemon: "#ffd257",
  coral: "#f0693c",
  rust: "#a94e2e",
  teal: "#0f6a73",
  aqua: "#3db5ab",
  plum: "#4a1d42",
  lilac: "#c08bd0",
  leaf: "#3d7244",
  mint: "#b4d68c",
} as const;
export type P = keyof typeof paper;
type Print = "dots" | "stripe" | "wave" | "scale" | "bandhani" | "bloom";

/** Every print in every colour it is used in. A pattern cannot take its colour from the shape that uses it. */
const runs: Record<Print, string[]> = {
  dots: ["#fff3da", "#e0486c", "#fff"],
  stripe: ["#ffd257", "#fff3da", "#fff", "#e0486c", "#3db5ab"],
  wave: ["#3db5ab", "#e0486c", "#fff3da", "#ffd257"],
  scale: ["#a94e2e", "#3d7244", "#0f6a73"],
  bandhani: ["#ffd257", "#fff", "#f2a81d", "#fff3da"],
  bloom: ["#fff3da", "#3db5ab", "#e0486c"],
};
export const ink = (print: Print, tone: string) => `url(#b-${print}-${tone.slice(1)})`;

const join = (pts: [number, number][]) => `M${pts.map((p) => p.map(f1).join(" ")).join("L")}Z`;

/** A scalloped disc, cut in short straight snips. */
export function scallop(r: number, waves: number, depth: number, seed = 1) {
  const q = rng(seed);
  const n = waves * 7;
  return join(
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360;
      const k = r * (1 - depth + depth * Math.pow(Math.abs(Math.sin((waves * a * Math.PI) / 360)), 0.7)) * (1 + (q() - 0.5) * 0.018);
      return polar(k, a);
    }),
  );
}

/** A petal or leaf pointing up from 0,0. */
export function snip(l: number, w: number, seed = 1, blunt = 0.62) {
  const q = rng(seed);
  const side = (s: number) =>
    Array.from({ length: 9 }, (_, i): [number, number] => {
      const u = (i + 1) / 10;
      const k = Math.pow(Math.sin(Math.PI * Math.pow(u, blunt < 0.5 ? 0.8 : 1.35)), 0.8);
      return [s * w * k * (1 + (q() - 0.5) * 0.07), -l * u];
    });
  return join([[0, 0], ...side(-1), [0, -l], ...side(1).reverse()]);
}

/** A star burst of long and short points. */
export function burst(n: number, r1: number, r2: number, seed = 1) {
  const q = rng(seed);
  return join(Array.from({ length: n * 2 }, (_, i) => polar((i % 2 ? r2 : r1) * (0.9 + q() * 0.2), (i * 180) / n)));
}

/** One sheet of paper: its hard shadow, its colour, and sometimes a print. */
export function Cut({ d, c, print, tone = "#fff", op = 0.34, lift = 6, part, transform, ...data }: { d: string; c: P; print?: Print; tone?: string; op?: number; lift?: number; part?: string; transform?: string } & Record<`data-${string}`, string | number>) {
  return (
    <g data-p={part} transform={transform} {...data}>
      {lift > 0 && <path d={d} fill="#3b0f24" opacity=".26" transform={`translate(${f1(lift * 0.7)} ${lift})`} />}
      <path d={d} fill={paper[c]} />
      {print && <path d={d} fill={ink(print, tone)} opacity={op} />}
    </g>
  );
}

const sheets: Record<Print, { w: number; h: number; turn?: number; draw: ReactNode }> = {
  dots: {
    w: 26,
    h: 26,
    turn: 18,
    draw: (
      <>
        <circle cx="7" cy="7" r="4.4" />
        <circle cx="20" cy="20" r="4.4" />
      </>
    ),
  },
  stripe: { w: 26, h: 26, turn: 32, draw: <path d="M0 0H11V26H0Z" /> },
  wave: { w: 44, h: 22, draw: <path d="M0 5L11 16L22 5L33 16L44 5V12L33 23L22 12L11 23L0 12Z" /> },
  scale: { w: 44, h: 44, draw: <path d="M0 0A22 22 0 0 0 44 0H38A16 16 0 0 1 6 0ZM-22 22A22 22 0 0 0 22 22H16A16 16 0 0 1 -16 22ZM22 22A22 22 0 0 0 66 22H60A16 16 0 0 1 28 22Z" /> },
  bandhani: {
    w: 60,
    h: 60,
    draw: (
      <>
        {Array.from({ length: 8 }, (_, i) => polar(17, i * 45)).map(([x, y], i) => (
          <circle key={i} cx={f1(30 + x)} cy={f1(30 + y)} r="3.4" />
        ))}
        <circle cx="30" cy="30" r="5" />
        <path d="M0 0H5A5 5 0 0 1 0 5ZM60 0V5A5 5 0 0 1 55 0ZM0 60V55A5 5 0 0 1 5 60ZM60 60H55A5 5 0 0 1 60 55Z" />
      </>
    ),
  },
  bloom: {
    w: 76,
    h: 76,
    draw: [20, 58].map((at) => (
      <g key={at} transform={`translate(${at} ${at})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d="M0 -3C-8 -9 -6 -17 0 -17C6 -17 8 -9 0 -3Z" transform={`rotate(${a})`} />
        ))}
      </g>
    )),
  },
};

export function Prints() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {(Object.keys(runs) as Print[]).flatMap((k) =>
          runs[k].map((tone) => (
            <pattern key={k + tone} id={`b-${k}-${tone.slice(1)}`} width={sheets[k].w} height={sheets[k].h} patternUnits="userSpaceOnUse" patternTransform={sheets[k].turn ? `rotate(${sheets[k].turn})` : undefined} fill={tone}>
              {sheets[k].draw}
            </pattern>
          )),
        )}
      </defs>
    </svg>
  );
}

/** Layered paper flower. `part` lets the engine unfold each layer. */
export function Bloom({ x, y, r, c, seed = 1, n = 9, part, layer = "layer" }: { x: number; y: number; r: number; c: [P, P, P]; seed?: number; n?: number; part?: string; layer?: string }) {
  const ring = (count: number, l: number, w: number, col: P, turn: number, key: number, print?: Print) => (
    <g key={key} data-p={layer} data-i={key}>
      {Array.from({ length: count }, (_, i) => (
        <Cut key={i} d={snip(l, w, seed + i + key * 20, 0.62)} c={col} print={print} lift={r * 0.035} transform={`rotate(${f1((i * 360) / count + turn)})`} op={0.28} />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-p={part}>
        {ring(n, r, r * 0.27, c[0], 0, 0)}
        {ring(n - 1, r * 0.72, r * 0.23, c[1], 14, 1)}
        {ring(n - 2, r * 0.46, r * 0.16, c[2], 4, 2)}
        <Cut d={scallop(r * 0.17, 8, 0.2, seed)} c={c[0] === "lemon" ? "plum" : "lemon"} lift={r * 0.03} />
      </g>
    </g>
  );
}

export function Svg({ box, children, className = "" }: { box: string; children: ReactNode; className?: string }) {
  return (
    <svg viewBox={box} fill="none" aria-hidden="true" className={`block w-full overflow-visible ${className}`}>
      {children}
    </svg>
  );
}
const Fx = () => <canvas data-p="fx" aria-hidden="true" className="b-fx" />;

const discs: P[] = ["gold", "coral", "lemon", "pink"];
/** Threaded paper discs, gathered at rest. */
export function Discs({ a, b, sag, rest, n, r, seed = 1 }: { a: [number, number]; b: [number, number]; sag: number; rest: number; n: number; r: number; seed?: number }) {
  return (
    <g data-p="garland" data-ax={a[0]} data-ay={a[1]} data-bx={b[0]} data-by={b[1]} data-sag={sag} data-rest={rest}>
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = rope(...a, ...b, sag * rest, i / (n - 1));
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
            <Cut d={scallop(r, 9, 0.16, seed + i)} c={discs[(i + seed) % 4]} lift={4} />
            <path d={scallop(r * 0.45, 6, 0.2, seed + i + 9)} fill={paper[discs[(i + seed + 2) % 4]]} />
          </g>
        );
      })}
    </g>
  );
}

/* ---------- The six occasions ---------- */

/** One enormous marigold, wider than the screen half, with garlands tied across it. */
export function Weddings() {
  const rings: [number, number, number, P, Print | undefined, string][] = [
    [470, 22, 0.13, "coral", "stripe", "#ffd257"],
    [392, 19, 0.14, "gold", undefined, ""],
    [318, 16, 0.15, "pink", "bandhani", "#ffd257"],
    [240, 13, 0.16, "lemon", undefined, ""],
    [166, 11, 0.17, "coral", "dots", "#fff3da"],
    [98, 9, 0.18, "plum", undefined, ""],
  ];
  return (
    <>
      <Svg box="0 0 1000 900">
        <g data-p="spikes" transform="translate(500 450)">
          <Cut d={burst(22, 470, 350, 4)} c="rose" lift={10} />
        </g>
        <g transform="translate(500 450)">
          {rings.map(([r, w, d, c, print, tone], i) => (
            <Cut key={r} d={scallop(r, w, d, i + 2)} c={c} print={print} tone={tone} op={0.5} lift={9} part="ring" data-i={i} />
          ))}
        </g>
        <Discs a={[60, 170]} b={[500, 90]} sag={300} rest={0.18} n={17} r={27} seed={2} />
        <Discs a={[500, 90]} b={[950, 190]} sag={300} rest={0.18} n={17} r={27} seed={3} />
        <Bloom x={500} y={92} r={92} c={["pink", "blush", "gold"]} seed={5} part="knot" />
        <Bloom x={56} y={176} r={70} c={["teal", "aqua", "lemon"]} seed={8} part="knot" />
        <Bloom x={948} y={196} r={76} c={["lilac", "cream", "pink"]} seed={11} part="knot" />
      </Svg>
      <Fx />
    </>
  );
}

/** A peacock tail that opens like a hand fan, and two fat paper rings. */
export function Engagements() {
  const n = 11;
  return (
    <>
      <Svg box="0 0 700 640">
        <g transform="translate(350 560)">
          {Array.from({ length: n }, (_, i) => {
            const u = (i / (n - 1)) * 2 - 1;
            return (
              <g key={i} data-p="slat" data-u={u} transform={`rotate(${f1(u * 24)})`}>
                <Cut d={snip(500, 74, 30 + i, 0.62)} c={i % 2 ? "teal" : "aqua"} print={i % 2 ? "wave" : undefined} tone="#3db5ab" op={0.5} lift={6} />
                <g transform="translate(0 -388)">
                  <Cut d={scallop(54, 10, 0.12, i)} c={i % 2 ? "lemon" : "mint"} lift={4} />
                  <Cut d={scallop(36, 8, 0.1, i + 3)} c={i % 2 ? "pink" : "teal"} lift={3} />
                  <Cut d={scallop(18, 7, 0.1, i + 6)} c="plum" lift={2} />
                </g>
              </g>
            );
          })}
        </g>
        <g transform="translate(0 474)">
          {(["a", "b"] as const).map((k) => (
            <g key={k} data-p={`ring-${k}`} transform={`translate(${k === "a" ? 226 : 474} 0)`}>
              <circle r="92" stroke="#3b0f24" strokeWidth="38" opacity=".28" cx="6" cy="9" />
              <circle r="92" stroke={paper[k === "a" ? "gold" : "lemon"]} strokeWidth="38" />
              <circle r="92" stroke={paper[k === "a" ? "lemon" : "gold"]} strokeWidth="9" strokeDasharray="3 15" strokeLinecap="round" />
              {k === "b" && (
                <g transform="translate(0 -122)">
                  <Cut d="M-44 -26L-24 -56H24L44 -26L0 26Z" c="cream" lift={5} />
                  <path d="M-44 -26H44L0 26Z" fill={paper.blush} />
                  <path d="M-16 -26H16L0 26Z" fill={paper.pink} />
                </g>
              )}
            </g>
          ))}
          <g data-p="ring-over" transform="translate(226 0)">
            <path d="M18 -90A92 92 0 0 1 90 -20" stroke={paper.gold} strokeWidth="38" />
            <path d="M18 -90A92 92 0 0 1 90 -20" stroke={paper.lemon} strokeWidth="9" strokeDasharray="3 15" strokeLinecap="round" />
          </g>
          <g data-p="glint">
            <path d={burst(4, 58, 12, 3)} fill="#fff" />
          </g>
        </g>
      </Svg>
      <Fx />
    </>
  );
}

export function Birthdays() {
  const tier = (x: number, y: number, w: number, h: number, c: P, icing: P, print: Print, i: number) => {
    const n = Math.round(w / 34);
    const drip = Array.from({ length: n }, (_, k) => `A${f1(w / n / 2)} ${f1(w / n / 2 + (k % 3) * 5)} 0 0 1 ${f1(x + w - ((k + 1) * w) / n)} ${y + 24}`).join("");
    return (
      <g data-p="tier" data-i={i}>
        <Cut d={`M${x} ${y}L${x + w} ${y + 3}L${x + w - 5} ${y + h}L${x + 4} ${y + h - 3}Z`} c={c} print={print} tone="#fff3da" lift={8} op={0.55} />
        <Cut d={`M${x - 5} ${y - 8}L${x + w + 5} ${y - 6}L${x + w} ${y + 24}${drip}Z`} c={icing} lift={4} />
      </g>
    );
  };
  return (
    <>
      <Svg box="0 0 500 520">
        <g data-p="plate">
          <Cut d={burst(18, 262, 214, 9)} c="lilac" lift={8} transform="translate(250 300)" />
        </g>
        <path data-p="ribbon" pathLength={1} strokeDasharray="1 1" d="M60 470C-30 440 -10 360 40 380C90 400 40 450 0 410C-50 350 -40 270 10 280C60 296 20 340 -20 300C-60 250 -40 190 0 170" stroke={paper.teal} strokeWidth="16" />
        <path data-p="ribbon" pathLength={1} strokeDasharray="1 1" d="M440 470C530 440 510 360 460 380C410 400 460 450 500 410C550 350 540 270 490 280C440 296 480 340 520 300C560 250 540 190 500 170" stroke={paper.coral} strokeWidth="16" />
        <Cut d="M50 474L452 470L440 500L66 502Z" c="teal" lift={7} />
        {tier(92, 356, 318, 116, "pink", "cream", "dots", 0)}
        {tier(142, 252, 218, 104, "gold", "pink", "stripe", 1)}
        {tier(188, 164, 126, 88, "aqua", "cream", "bloom", 2)}
        {[206, 232, 258, 284].map((x, i) => (
          <g key={x} data-p="candle" data-i={i}>
            <Cut d={`M${x - 6} ${100 + (i % 2) * 14}L${x + 7} ${101 + (i % 2) * 14}L${x + 6} 162L${x - 7} 160Z`} c={(["plum", "coral", "teal", "pink"] as P[])[i]} print="stripe" lift={3} op={0.6} />
            <g transform={`translate(${x} ${98 + (i % 2) * 14})`}>
              <g data-p="flame">
                <Cut d={snip(48, 17, i + 3, 0.4)} c="gold" lift={3} />
                <path d={snip(27, 9, i + 7, 0.4)} fill={paper.cream} transform="translate(0 -3)" />
              </g>
            </g>
          </g>
        ))}
      </Svg>
      <Fx />
    </>
  );
}

/** A mirror ball, bulbs that snap on in turn, and beams that chase the cursor. */
export function Parties() {
  const ball: ReactNode[] = [];
  for (let row = 0; row < 9; row++) {
    const a1 = -90 + row * 20;
    const a2 = a1 + 18;
    const n = 7;
    for (let k = 0; k < n; k++) {
      const pt = (lat: number, lon: number): [number, number] => [f1(150 * Math.cos((lat * Math.PI) / 180) * Math.sin((lon * Math.PI) / 180)), f1(150 * Math.sin((lat * Math.PI) / 180))];
      const l1 = -84 + k * 24;
      const pts = [pt(a1, l1), pt(a1, l1 + 22), pt(a2, l1 + 22), pt(a2, l1)];
      ball.push(<path key={`${row}${k}`} data-p="facet" data-i={row * 3 + k * 5} d={join(pts)} fill={paper.lilac} />);
    }
  }
  const bulbs = Array.from({ length: 13 }, (_, i) => {
    const u = i / 12;
    return [60 + u * 1180, 90 + Math.sin(u * Math.PI * 3) * 26 + 70 * Math.sin(u * Math.PI)] as const;
  });
  return (
    <>
      <Svg box="0 0 1300 760">
        <Cut d="M20 60L700 18L1290 44L1322 730L640 744L46 700Z" c="lilac" lift={14} part="sheet" />
        <path data-p="night" d="M20 60L700 18L1290 44L1322 730L640 744L46 700Z" fill={paper.plum} opacity="0" />
        <path data-p="print" d="M20 60L700 18L1290 44L1322 730L640 744L46 700Z" fill={ink("bandhani", "#fff")} opacity=".3" />
        <clipPath id="b-party">
          <path d="M20 60L700 18L1290 44L1322 730L640 744L46 700Z" />
        </clipPath>
        <g clipPath="url(#b-party)">
          {(["lemon", "pink", "aqua"] as P[]).map((c, i) => (
            <path key={c} data-p="beam" data-i={i} d="M0 0L-120 900H120Z" fill={paper[c]} opacity="0" transform={`translate(${[260, 660, 1060][i]} 0)`} />
          ))}
        </g>
        <path d={`M20 62L${bulbs.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}L1290 46`} stroke={paper.plum} strokeWidth="5" data-p="wire" />
        {bulbs.map(([x, y], i) => (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
            <g data-p="bulb" data-i={i}>
              <path data-p="shine" d={burst(9, 62, 34, i)} fill={paper[(["lemon", "pink", "aqua", "gold"] as P[])[i % 4]]} opacity="0" transform="translate(0 42)" />
              <Cut d="M-10 0L10 1L9 17L-9 17Z" c="rose" lift={2} />
              <Cut d={snip(58, 23, i + 40, 0.62)} c="cream" lift={4} transform="translate(0 70)" />
              <path data-p="on" d={snip(58, 23, i + 40, 0.62)} fill={paper[(["gold", "pink", "aqua", "coral"] as P[])[i % 4]]} transform="translate(0 70)" opacity="0" />
            </g>
          </g>
        ))}
        <g transform="translate(985 318)">
          <path d="M0 -300V-150" stroke={paper.plum} strokeWidth="6" data-p="wire" />
          <g data-p="ball">
            <circle r="154" fill="#3b0f24" opacity=".28" cx="10" cy="14" />
            <circle r="154" fill={paper.plum} />
            {ball}
          </g>
        </g>
      </Svg>
      <Fx />
    </>
  );
}

export function Housewarmings() {
  return (
    <>
      <Svg box="0 0 600 720">
        <Cut d="M30 690L38 288L300 60L566 280L574 694Z" c="coral" lift={12} />
        <path d="M30 690L38 288L300 60L566 280L574 694Z" fill={ink("scale", paper.rust)} opacity=".5" />
        <Cut d="M-14 306L300 22L616 300L584 338L300 92L20 344Z" c="plum" print="wave" tone="#e0486c" lift={9} op={0.8} />
        <Cut d={scallop(46, 9, 0.18, 3)} c="lemon" lift={5} transform="translate(300 178)" />
        <Cut d={scallop(24, 7, 0.18, 5)} c="pink" lift={3} transform="translate(300 178)" />
        {/* Light, folded flat until the doors open */}
        <g transform="translate(300 640)">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} data-p="ray" data-a={-80 + i * 20} transform="scale(.01)">
              <path d="M-13 0L-34 -520L34 -520L13 0Z" fill={paper[(["lemon", "gold", "cream"] as P[])[i % 3]]} opacity=".94" />
            </g>
          ))}
        </g>
        <Cut d="M168 690V404C168 330 224 282 300 268C376 282 432 330 432 404V690Z" c="cream" lift={7} />
        <path data-p="inside" d="M186 690V410C186 344 236 300 300 288C364 300 414 344 414 410V690Z" fill={paper.rose} />
        <clipPath id="b-doorway">
          <path d="M186 690V410C186 344 236 300 300 288C364 300 414 344 414 410V690Z" />
        </clipPath>
        <g clipPath="url(#b-doorway)">
          <g data-p="sun" transform="translate(300 780)">
            <path d={burst(14, 92, 66, 5)} fill={paper.gold} />
            <path d={scallop(52, 10, 0.12, 3)} fill={paper.cream} />
          </g>
        </g>
        {([-1, 1] as const).map((s) => (
          <g key={s} data-p="door" data-side={s} transform={`translate(${s < 0 ? 186 : 414} 0)`}>
            <g transform={s < 0 ? undefined : "scale(-1 1)"}>
              <Cut d="M0 690V410C0 344 50 300 113 288V690Z" c="teal" print="bloom" tone="#3db5ab" lift={0} op={0.75} />
              <path d="M18 640V560H96V640ZM18 540V430H96V540Z" fill={paper.aqua} />
              <circle cx="98" cy="500" r="8" fill={paper.lemon} />
            </g>
          </g>
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const [x, y] = rope(140, 300, 460, 300, 46, i / 8);
          return (
            <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
              <Cut part="flag" d="M-19 0L19 1L1 54Z" c={(["pink", "lemon", "mint"] as P[])[i % 3]} lift={3} />
            </g>
          );
        })}
        {[74, 526, 20, 580].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i < 2 ? 690 : 706}) scale(${i < 2 ? 1.1 : 1.4})`}>
            <g transform="translate(0 -14)">
              <g data-p="flame">
                <Cut d={snip(44, 15, i + 3, 0.4)} c="lemon" lift={2} />
                <path d={snip(24, 8, i + 9, 0.4)} fill={paper.pink} transform="translate(0 -3)" />
              </g>
            </g>
            <Cut d="M-32 -14L32 -13L20 14L-19 14Z" c="pink" lift={4} />
          </g>
        ))}
      </Svg>
      <Fx />
    </>
  );
}

export function Anniversaries() {
  const a = "M300 860C300 720 620 700 620 540C620 400 330 420 330 270";
  const b = "M640 860C640 720 320 700 320 540C320 400 640 400 640 220";
  const leaf = (x: number, y: number, l: number, turn: number, c: P, at: number, print?: Print) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
      <g data-p="sprig" data-at={at}>
        <Cut d={snip(l, l * 0.27, x, 0.62)} c={c} print={print} tone="#fff3da" transform={`rotate(${turn})`} lift={6} />
      </g>
    </g>
  );
  return (
    <>
      <Svg box="0 0 960 860">
        <Cut d="M-20 860C40 560 240 470 470 470C740 470 900 580 990 860V1020H-20Z" c="mint" print="scale" tone="#3d7244" lift={10} op={0.24} />
        {[a, b].map((d, i) => (
          <g key={i}>
            <path data-p="stem" pathLength={1} strokeDasharray="1 1" d={d} stroke="#3b0f24" strokeWidth="26" opacity=".22" transform="translate(6 9)" />
            <path data-p="stem" pathLength={1} strokeDasharray="1 1" d={d} stroke={paper[i ? "teal" : "leaf"]} strokeWidth="26" />
          </g>
        ))}
        {leaf(330, 760, 150, -74, "leaf", 0.1)}
        {leaf(620, 756, 156, 70, "teal", 0.12, "stripe")}
        {leaf(626, 560, 170, 80, "leaf", 0.4, "wave")}
        {leaf(316, 548, 164, -84, "aqua", 0.42)}
        {leaf(334, 330, 150, -108, "leaf", 0.72)}
        {leaf(640, 330, 150, 104, "teal", 0.74)}
        <Bloom x={330} y={240} r={236} c={["pink", "blush", "coral"]} seed={14} n={11} part="head" />
        <Bloom x={654} y={170} r={196} c={["gold", "lemon", "pink"]} seed={21} n={10} part="head" />
        <Bloom x={156} y={470} r={74} c={["lilac", "cream", "pink"]} seed={31} n={8} part="small" />
        <Bloom x={828} y={440} r={88} c={["coral", "lemon", "cream"]} seed={36} n={8} part="small" />
      </Svg>
      <Fx />
    </>
  );
}

/* ---------- The baraat ---------- */

export function Elephant() {
  return (
    <Svg box="0 0 720 620" className="b-elephant">
      {/* far legs */}
      <g data-p="leg" data-k="0.5" data-x="248" data-y="410">
        <Cut d="M210 400L292 404L286 586L216 586Z" c="rose" lift={0} />
      </g>
      <g data-p="leg" data-k="0" data-x="468" data-y="410">
        <Cut d="M430 400L512 404L506 586L436 586Z" c="rose" lift={0} />
      </g>
      <path data-p="tail" d="M150 270C100 300 96 360 112 420" stroke={paper.pink} strokeWidth="18" strokeLinecap="round" />
      <Cut d="M136 330C132 220 220 160 360 160C500 160 572 220 570 330C568 430 500 470 350 470C210 470 140 440 136 330Z" c="pink" lift={12} />
      <g data-p="leg" data-k="0" data-x="198" data-y="410">
        <Cut d="M156 396L244 402L238 594L164 594Z" c="pink" lift={6} />
        <Cut d="M160 540L240 542L239 562L162 562Z" c="lemon" lift={0} />
      </g>
      <g data-p="leg" data-k="0.5" data-x="418" data-y="410">
        <Cut d="M374 396L462 402L456 594L382 594Z" c="pink" lift={6} />
        <Cut d="M378 540L458 542L457 562L380 562Z" c="lemon" lift={0} />
      </g>
      {/* blanket and howdah with the envelope */}
      <Cut d="M222 176L450 166L470 372L436 392L402 372L368 394L334 374L300 396L266 376L232 398L206 374Z" c="teal" print="bandhani" tone="#ffd257" lift={8} op={0.95} />
      <Cut d="M214 330L466 322L469 350L209 358Z" c="lemon" lift={0} />
      <Cut d="M232 170L254 84L426 78L444 162Z" c="gold" print="stripe" tone="#e0486c" lift={8} op={0.6} />
      <g data-p="post">
        <Cut d="M246 -34L430 -42L436 82L252 90Z" c="cream" lift={8} />
        <path d="M246 -34L340 34L430 -42" stroke={paper.pink} strokeWidth="9" strokeLinejoin="round" />
        <Cut d={scallop(22, 9, 0.16, 4)} c="pink" lift={3} transform="translate(341 34)" />
      </g>
      {/* head */}
      <g data-p="nod">
        <path data-p="trunk" d="M652 300C704 370 690 470 640 506C612 524 596 500 606 484" stroke="#3b0f24" strokeWidth="50" strokeLinecap="round" opacity=".2" transform="translate(7 9)" />
        <path data-p="trunk" d="M652 300C704 370 690 470 640 506C612 524 596 500 606 484" stroke={paper.pink} strokeWidth="50" strokeLinecap="round" />
        <Cut d="M520 250C520 160 600 130 660 170C712 206 706 330 650 366C590 396 520 350 520 250Z" c="pink" lift={9} />
        <Cut d="M640 352L690 420L660 372Z" c="cream" lift={3} />
        <Cut d="M560 160L650 146L640 250L604 282L570 254Z" c="gold" print="dots" tone="#e0486c" lift={5} op={0.9} />
        <Cut d={scallop(15, 8, 0.2, 2)} c="plum" lift={0} transform="translate(662 252)" />
        <g data-p="ear">
          <Cut d="M536 214C450 160 408 250 436 330C456 392 520 396 548 330C560 290 560 240 536 214Z" c="rose" lift={8} />
          <Cut d="M520 236C466 208 440 262 456 318C468 356 506 356 524 318C534 288 534 254 520 236Z" c="blush" print="bloom" tone="#e0486c" lift={0} op={0.6} />
        </g>
      </g>
    </Svg>
  );
}

export function Parasol({ c, d }: { c: [P, P]; d: Print }) {
  return (
    <Svg box="0 0 300 560">
      <path d="M150 120V560" stroke={paper.plum} strokeWidth="11" />
      <g data-p="twirl">
        <Cut d="M10 178C20 76 90 20 150 14C210 20 280 76 290 178L262 160L234 180L206 160L178 180L150 160L122 180L94 160L66 180L38 160Z" c={c[0]} print={d} tone={paper[c[1]]} lift={8} op={0.85} />
        {[38, 94, 150, 206, 262].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i % 2 ? 176 : 166})`}>
            <Cut part="tassel" d="M-6 0L6 0L9 40L-9 40Z" c={c[1]} lift={3} />
          </g>
        ))}
        <Cut d={scallop(17, 8, 0.2, 5)} c="coral" lift={3} transform="translate(150 12)" />
      </g>
    </Svg>
  );
}

export function Dhol() {
  return (
    <Svg box="0 0 520 420">
      <g data-p="shake">
        <Cut d="M80 130L440 110L450 330L90 316Z" c="coral" print="wave" tone="#ffd257" lift={10} op={0.9} />
        <Cut d="M58 118C100 118 116 170 116 222C116 276 100 330 62 330C24 330 10 276 10 222C10 170 22 118 58 118Z" c="cream" lift={6} />
        <Cut d="M58 158C82 158 88 192 88 222C88 256 80 290 60 290C40 290 34 256 34 222C34 192 38 158 58 158Z" c="plum" lift={0} />
        <Cut d="M446 96C490 96 510 160 510 222C510 286 490 346 450 346C416 346 404 286 404 222C404 160 414 96 446 96Z" c="lemon" lift={6} />
      </g>
      <g data-p="stick" data-k="0" transform="translate(470 40)">
        <path d="M-10 160L60 -30" stroke={paper.teal} strokeWidth="16" strokeLinecap="round" />
      </g>
      <g data-p="stick" data-k="0.5" transform="translate(30 60)">
        <path d="M20 150L-60 -20" stroke={paper.teal} strokeWidth="16" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

export function Trumpet() {
  return (
    <Svg box="0 0 560 320">
      <g data-p="toot">
        <path d="M20 250C160 250 190 176 330 150" stroke="#3b0f24" strokeWidth="34" opacity=".22" transform="translate(6 9)" strokeLinecap="round" />
        <path d="M20 250C160 250 190 176 330 150" stroke={paper.teal} strokeWidth="34" strokeLinecap="round" />
        <Cut d="M300 126L486 8C530 60 540 150 520 226L318 186Z" c="teal" lift={8} print="stripe" tone="#3db5ab" op={0.9} />
        <Cut d="M486 8C530 60 540 150 520 226C480 180 470 60 486 8Z" c="coral" lift={3} />
        <Cut d="M120 216L200 190L206 282L132 300Z" c="pink" print="dots" lift={5} op={0.6} />
      </g>
      <g data-p="note">
        <Cut d={burst(7, 34, 16, 3)} c="cream" lift={4} transform="translate(590 60)" />
        <Cut d={burst(6, 24, 11, 5)} c="aqua" lift={3} transform="translate(640 140)" />
        <Cut d={burst(6, 19, 9, 7)} c="lemon" lift={3} transform="translate(580 180)" />
      </g>
    </Svg>
  );
}
