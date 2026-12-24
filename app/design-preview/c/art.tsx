/**
 * World C: one palace at dusk. Every room is drawn twice, unlit and lit, and a
 * soft circle of light uncovers the lit one from its own lamp outwards.
 */
import type { ReactNode } from "react";
import { f1, polar, rng } from "../geom";

type Pt = [number, number];

/** A cusped palace arch: straight sides, then lobes climbing to a point. */
export function arch(x: number, base: number, w: number, spring: number, lobes = 5, rise = 0.62) {
  const R = w * 0.62;
  const top = Math.acos((R - w / 2) / R);
  const k = (rise * w) / (R * Math.sin(top));
  const left = Array.from({ length: lobes + 1 }, (_, i): Pt => {
    const a = (top * i) / lobes;
    return [x + R - R * Math.cos(a), spring - R * Math.sin(a) * k];
  });
  const right = left.slice(0, -1).reverse().map(([px, py]): Pt => [2 * x + w - px, py]);
  const pts = [...left, ...right];
  const lobe = pts.slice(1).map(([px, py], i) => {
    const r = Math.hypot(px - pts[i][0], py - pts[i][1]) * 0.56;
    return `A${f1(r)} ${f1(r)} 0 0 1 ${f1(px)} ${f1(py)}`;
  });
  return `M${f1(x)} ${base}V${f1(spring)}${lobe.join("")}V${base}Z`;
}

/** An onion dome sitting on y, with its spire. */
export function dome(x: number, y: number, w: number) {
  const c = x + w / 2;
  const p = (a: number, b: number) => `${f1(x + a * w)} ${f1(y - b * w)}`;
  return `M${p(0.04, 0)}C${p(-0.13, 0.3)} ${p(0.1, 0.58)} ${p(0.36, 0.72)}C${p(0.45, 0.78)} ${p(0.485, 0.86)} ${f1(c)} ${f1(y - w * 1.12)}C${p(0.515, 0.86)} ${p(0.55, 0.78)} ${p(0.64, 0.72)}C${p(0.9, 0.58)} ${p(1.13, 0.3)} ${p(0.96, 0)}Z`;
}

/** A row of pointed merlons along a wall top. */
export const merlons = (x: number, y: number, w: number, n: number, h: number) => {
  const s = w / n;
  return `M${x} ${y}${Array.from({ length: n }, (_, i) => {
    const a = x + i * s;
    return `L${f1(a + s * 0.08)} ${f1(y - h * 0.5)}Q${f1(a + s * 0.12)} ${f1(y - h * 0.86)} ${f1(a + s * 0.5)} ${f1(y - h)}Q${f1(a + s * 0.88)} ${f1(y - h * 0.86)} ${f1(a + s * 0.92)} ${f1(y - h * 0.5)}L${f1(a + s)} ${y}`;
  }).join("")}Z`;
};

/** Shadows on a moon 200 wide each way from 200, 200. */
export const seas = "M96 120C130 84 190 96 196 132C202 166 150 176 124 164C96 154 78 142 96 120ZM214 214C262 196 322 226 312 268C302 306 238 300 212 274C192 254 188 226 214 214ZM110 236C136 228 158 246 150 268C142 288 112 284 102 266C96 254 98 240 110 236Z";

/** The far side of the lake, standing on 0. */
export const shore = `M-1600 2V-20Q-1300 -64 -1050 -26Q-880 -74 -700 -24Q-560 -58 -430 -16H-330V-34H-300V-52H-214V-34H-150V-46H-96V-22H-40V-10Q90 -30 200 -12Q380 -52 540 -18Q760 -66 960 -22Q1240 -70 1600 -20V2Z${dome(-292, -51, 70)}${dome(-147, -45, 48)}${dome(-329, -33, 26)}M-10 2V-30H-2V2Z`;

/** A string of round beads: marigolds by day, bulbs by night. */
export const Beads = ({ d, w = 16, gap = 1.12, c, part, ...rest }: { d: string; w?: number; gap?: number; c: string; part?: string } & Record<`data-${string}`, string | number>) => (
  <path d={d} data-p={part} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`0 ${f1(w * gap)}`} {...rest} />
);

const swag = (x1: number, y1: number, x2: number, y2: number, drop: number) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + drop * 2} ${x2} ${y2}`;

/** A pierced stone screen. */
const Jali = ({ x, y, w, h, c, s = 26 }: { x: number; y: number; w: number; h: number; c: string; s?: number }) => {
  const d: string[] = [];
  for (let j = 0; j < h / s; j++) for (let i = 0; i < w / s; i++) d.push(`M${f1(x + (i + 0.5) * s)} ${f1(y + (j + 0.12) * s)}l${f1(s * 0.38)} ${f1(s * 0.38)}l${f1(-s * 0.38)} ${f1(s * 0.38)}l${f1(-s * 0.38)} ${f1(-s * 0.38)}Z`);
  return <path d={d.join("")} fill={c} />;
};

const flame = "M0 0C-13 -8 -13 -24 -4 -36C-2 -28 4 -30 2 -46C14 -34 15 -10 0 0Z";
const Diya = ({ x, y, s = 1, l, i = 0 }: { x: number; y: number; s?: number; l: boolean; i?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-p="flame" data-i={i} opacity={l ? 1 : 0}>
      <circle r="70" cy="-24" fill="url(#c-g-gold)" opacity=".7" />
      <path d={flame} fill="#ffd27a" />
      <path d={flame} fill="#fff6dc" transform="translate(0 -3) scale(.5)" />
    </g>
    <path d="M-32 -4Q0 12 32 -4Q26 22 0 22Q-26 22 -32 -4Z" fill={l ? "#c8623a" : "#4d2434"} />
    <path d="M-32 -4Q0 10 32 -4" stroke={l ? "#ffd58c" : "#6e3a4c"} strokeWidth="3" />
  </g>
);

/** Light and shade shared by every room. */
export function Lights() {
  const glow = (id: string, c: string, mid = 0.42) => (
    <radialGradient key={id} id={`c-g-${id}`}>
      <stop stopColor={c} stopOpacity=".95" />
      <stop offset={mid} stopColor={c} stopOpacity=".34" />
      <stop offset="1" stopColor={c} stopOpacity="0" />
    </radialGradient>
  );
  const wall = (id: string, stops: [number, string][], x2 = 0, y2 = 1) => (
    <linearGradient key={id} id={`c-l-${id}`} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {glow("gold", "#ffb546")}
        {glow("rose", "#ff7f7a")}
        {glow("teal", "#4fd0c8")}
        {glow("pink", "#ff5fa2")}
        {glow("violet", "#a66bff")}
        {glow("green", "#b9e06a")}
        {glow("ivory", "#fff0cf", 0.3)}
        {wall("wed", [[0, "#7a2a3c"], [0.45, "#d9743f"], [0.8, "#ffc163"], [1, "#ffdf9c"]])}
        {wall("eng", [[0, "#0d3b46"], [0.6, "#1f7d80"], [1, "#8fd8c6"]])}
        {wall("bir", [[0, "#8a3a2f"], [0.5, "#f0963c"], [1, "#ffd886"]])}
        {wall("door", [[0, "#b04a2a"], [0.4, "#f59a45"], [1, "#fff0bf"]])}
        {wall("dusk", [[0, "#1a0f2a"], [0.5, "#54204a"], [1, "#a8434f"]])}
        {wall("wall", [[0, "#6a2c40"], [0.1, "#4b2039"], [0.4, "#331734"], [1, "#1d0e25"]])}
        {wall("wood", [[0, "#7c3324"], [1, "#4e1d22"]])}
        {wall("paper", [[0, "#ffe6ad"], [0.55, "#ffb04e"], [1, "#ef6a35"]])}
        <linearGradient id="c-l-spill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffd487" stopOpacity=".95" />
          <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="c-l-beam" x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {["#ff5fa2", "#ffc35c", "#4fd0c8"].map((c, i) => (
          <linearGradient key={c} id={`c-beam-${i}`} x1="0" y1="1" x2="0" y2="0">
            <stop stopColor={c} />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </linearGradient>
        ))}
        <radialGradient id="c-m">
          <stop offset=".35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="c-moon" cx=".6" cy=".36" r=".74">
          <stop stopColor="#fff4d9" />
          <stop offset=".5" stopColor="#ffd692" />
          <stop offset="1" stopColor="#ee8d5a" />
        </radialGradient>
        <symbol id="c-lantern" viewBox="-60 -80 120 160" overflow="visible">
          <circle r="150" fill="url(#c-g-gold)" opacity=".5" />
          <use href="#c-paper" x="-60" y="-80" width="120" height="160" />
        </symbol>
        <symbol id="c-paper" viewBox="-60 -80 120 160" overflow="visible">
          <path d="M-34 -58Q0 -76 34 -58Q56 -10 38 56Q0 68 -38 56Q-56 -10 -34 -58Z" fill="url(#c-l-paper)" />
          <path d="M-12 -65Q-24 0 -14 62M12 -65Q24 0 14 62" stroke="#b0432a" strokeOpacity=".35" strokeWidth="2.5" fill="none" />
          <path d="M-38 56Q0 68 38 56L34 64Q0 75 -34 64Z" fill="#8f2f2c" />
        </symbol>
      </defs>
    </svg>
  );
}

type Draw = (l: boolean) => ReactNode;
/** `at` is the lamp; light grows from radius r[0] at rest to r[1] when lit. */
function Room({ id, box, at, r, draw, over, glow }: { id: string; box: [number, number]; at: Pt; r: Pt; draw: Draw; over?: ReactNode; glow: string }) {
  return (
    <>
      <span data-p="glow" className="c-glow" style={{ left: `${(at[0] / box[0]) * 100}%`, top: `${(at[1] / box[1]) * 100}%`, background: `radial-gradient(closest-side, ${glow}, transparent)` }} />
      <svg viewBox={`0 0 ${box[0]} ${box[1]}`} fill="none" aria-hidden="true" className="c-room">
        <mask id={`c-mask-${id}`} maskUnits="userSpaceOnUse" x="-1000" y="-400" width={box[0] + 1600} height={box[1] + 1000}>
          <circle data-p="light" data-r={r[0]} data-to={r[1]} cx={at[0]} cy={at[1]} r={r[0]} fill="url(#c-m)" />
        </mask>
        {draw(false)}
        <g data-p="lit" mask={`url(#c-mask-${id})`}>
          {draw(true)}
        </g>
        {over}
      </svg>
      <canvas data-p="fx" aria-hidden="true" className="c-fx" />
    </>
  );
}

const Rosette = ({ x, y, r, c, c2 }: { x: number; y: number; r: number; c: string; c2: string }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse key={i} cy={-r * 0.64} rx={r * 0.2} ry={r * 0.36} fill={c} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={r * 0.26} fill={c2} />
  </g>
);

/* ---------- Weddings: the courtyard ---------- */
export function Weddings() {
  const hall = arch(84, 900, 732, 470, 6, 0.5);
  const draw: Draw = (l) => {
    const q = (a: string, b: string) => (l ? b : a);
    return (
      <>
        <path d="M0 900V96H900V900Z" fill={q("#38193a", "#8e3b4e")} />
        <path d="M24 900V120H876V900" stroke={q("#5b2a4c", "#ffc777")} strokeWidth="5" />
        <path d="M44 900V140H856V900" stroke={q("#4a2142", "#e08a55")} strokeWidth="2.5" />
        <path d={merlons(0, 98, 900, 15, 56)} fill={q("#38193a", "#a14a4c")} />
        <Rosette x={152} y={236} r={70} c={q("#532748", "#ffb760")} c2={q("#6b3457", "#fff0cf")} />
        <Rosette x={748} y={236} r={70} c={q("#532748", "#ffb760")} c2={q("#6b3457", "#fff0cf")} />
        <path d={hall} fill={q("#1b0c22", "url(#c-l-wed)")} />
        <g clipPath="url(#c-hall)">
          {/* the far colonnade */}
          {[112, 262, 412, 562, 712].map((x) => (
            <path key={x} d={arch(x - 38, 760, 128, 560, 3)} fill={q("#260f2a", "#b4502f")} opacity={l ? 0.5 : 1} />
          ))}
          <path d="M0 760H900V900H0Z" fill={q("#2b1230", "#e88a45")} />
          <path d="M0 760H900" stroke={q("#4a2142", "#fff0cf")} strokeWidth="4" />
          <path d="M230 900L330 760M670 900L570 760M450 900V760M40 900L200 760M860 900L700 760" stroke={q("#3d1b3c", "#c25f35")} strokeWidth="3" />
          {/* the mandap */}
          <path d="M196 424Q450 268 704 424L716 462Q450 372 184 462Z" fill={q("#5a2338", "#b8324f")} />
          <path d="M196 424Q450 268 704 424" stroke={q("#7c3d56", "#ffdf9c")} strokeWidth="7" />
          <path d={`M184 462${Array.from({ length: 12 }, (_, i) => `Q${206 + i * 44.3} ${510 - Math.sin(((i + 0.5) / 12) * Math.PI) * 84} ${f1(228.3 + i * 44.3)} ${f1(462 - Math.sin(((i + 1) / 12) * Math.PI) * 44)}`).join("")}Q450 372 184 462Z`} fill={q("#6a2c44", "#e2556b")} />
          {[214, 662].map((x) => (
            <g key={x}>
              <path d={`M${x} 452H${x + 26}L${x + 22} 846H${x + 4}Z`} fill={q("#4a2142", "#ffcf7d")} />
              <path d={`M${x + 18} 452H${x + 26}L${x + 22} 846H${x + 16}Z`} fill={q("#38193a", "#d9743f")} />
              <path d={`M${x - 10} 846H${x + 36}V864H${x - 10}Z`} fill={q("#5b2a4c", "#fff0cf")} />
            </g>
          ))}
          {/* two seats and the fire between them */}
          <path d="M322 838V742Q322 692 358 692Q394 692 394 742V838ZM506 838V742Q506 692 542 692Q578 692 578 742V838Z" fill={q("#5a2338", "#a02744")} />
          <path d="M334 742Q334 706 358 706Q382 706 382 742M518 742Q518 706 542 706Q566 706 566 742" stroke={q("#7c3d56", "#ffd58c")} strokeWidth="4" />
          <path d="M312 806H404V850H312ZM496 806H588V850H496Z" fill={q("#6a2c44", "#d8445f")} />
          <path d="M408 872L420 838H480L492 872Z" fill={q("#4a2142", "#a9512f")} />
          <path d="M420 838H480" stroke={q("#6b3457", "#fff0cf")} strokeWidth="5" />
        </g>
        <path d={hall} stroke={q("#6b3457", "#ffdf9c")} strokeWidth="9" />
      </>
    );
  };
  const strings: [number, number, number, number, number][] = [
    [96, 470, 300, 330, 100],
    [300, 330, 450, 236, 90],
    [450, 236, 600, 330, 90],
    [600, 330, 804, 470, 100],
  ];
  return (
    <Room
      id="wed"
      box={[900, 900]}
      at={[450, 800]}
      r={[230, 1250]}
      glow="rgb(255 150 70 / .5)"
      draw={draw}
      over={
        <>
          <clipPath id="c-hall">
            <path d={hall} />
          </clipPath>
          {strings.map((s, i) => (
            <g key={i} data-p="swag" data-s={s.join(" ")} data-i={i}>
              <Beads d={swag(...s)} w={25} c="#b5542c" gap={0.86} />
              <Beads d={swag(...s)} w={13} c="#ffb84a" gap={1.65} />
            </g>
          ))}
          <g clipPath="url(#c-hall)">
          {[300, 450, 600].map((x, i) => (
            <g key={x} transform={`translate(${x} ${[330, 236, 330][i]})`}>
              <g data-p="lamp" data-i={i} data-len={[150, 214, 150][i]}>
                <path d="M0 -400V0" stroke="#c98a4a" strokeWidth="3" />
                <circle r="130" cy="34" fill="url(#c-g-gold)" data-p="halo" opacity="0" />
                <path d="M-20 0H20L30 22L18 66H-18L-30 22Z" fill="#8a4a2c" />
                <path d="M-13 9H13L20 24L12 56H-12L-20 24Z" fill="#ffdf9c" data-p="wick" opacity=".25" />
                <path d="M-20 0L0 -20L20 0ZM-9 66L0 84L9 66Z" fill="#c98a4a" />
              </g>
            </g>
          ))}
          </g>
          <g transform="translate(450 840)">
            <circle r="210" cy="-40" fill="url(#c-g-gold)" data-p="fireglow" opacity=".3" />
            <g data-p="fire">
              <path d="M0 0C-42 -14 -40 -64 -14 -104C-10 -74 10 -86 4 -138C46 -92 50 -20 0 0Z" fill="#ff8a3c" />
              <path d="M0 0C-26 -10 -24 -44 -8 -70C-4 -50 8 -56 4 -90C30 -58 30 -12 0 0Z" fill="#ffe2a0" />
            </g>
          </g>
        </>
      }
    />
  );
}

/* ---------- Engagements: the moonlit window ---------- */
export function Engagements() {
  const n = 11;
  const pane = arch(130, 640, 300, 330, 4, 0.56);
  const draw: Draw = (l) => {
    const q = (a: string, b: string) => (l ? b : a);
    return (
      <>
        <path d={dome(120, 118, 320)} fill={q("#38193a", "#2b7478")} transform="translate(0 0) scale(1 .5)" />
        <path d="M60 60H500L520 96H40Z" fill={q("#4a2142", "#59b0a6")} />
        <path d="M74 96H486V640H74Z" fill={q("#32163a", "#1f5f66")} />
        <path d="M92 114H468V640H92Z" stroke={q("#54284e", "#9fe0d0")} strokeWidth="3" />
        <path d={pane} fill={q("#140a1f", "url(#c-l-eng)")} />
        <g clipPath="url(#c-pane)">
          <circle cx="292" cy="372" r="118" fill={q("#5a3a55", "#fff4d9")} />
          <circle cx="292" cy="372" r="230" fill="url(#c-g-ivory)" opacity={l ? 0.8 : 0.12} />
          <path d="M112 640V590L160 560L186 574L214 540L240 582L300 562L330 590L380 556L440 600V640Z" fill={q("#1d0e25", "#0d3b46")} />
        </g>
        <path d={pane} stroke={q("#6b3457", "#d5f3e6")} strokeWidth="7" />
        <path d="M34 636H526L506 668H54Z" fill={q("#54284e", "#7cc9ba")} />
        <path d="M54 668H506V770H54Z" fill={q("#2c1333", "#1a4f57")} />
        <Jali x={72} y={682} w={416} h={78} c={q("#4a2142", "#8fd8c6")} />
        <path d="M44 770H516L470 826H400L380 800H180L160 826H90Z" fill={q("#3d1b3c", "#2b7478")} />
      </>
    );
  };
  return (
    <Room
      id="eng"
      box={[560, 1120]}
      at={[292, 372]}
      r={[190, 1200]}
      glow="rgb(70 200 190 / .42)"
      draw={draw}
      over={
        <>
          <clipPath id="c-pane">
            <path d={pane} />
          </clipPath>
          <g transform="translate(332 616)">
            {Array.from({ length: n }, (_, i) => {
              const u = (i / (n - 1)) * 2 - 1;
              const len = 400 + (1 - u * u) * 64;
              return (
                <g key={i} data-p="feather" data-u={u} data-i={i} transform={`rotate(${f1(u * 9 - 8)})`}>
                  <path d={`M0 0Q26 ${f1(len * 0.5)} 0 ${f1(len)}`} stroke="#1f7d80" strokeWidth="5" />
                  <path d={Array.from({ length: 15 }, (_, k) => {
                    const v = 0.24 + k * 0.045;
                    const x = 52 * v * (1 - v);
                    return `M${f1(x)} ${f1(len * v)}l-19 21M${f1(x)} ${f1(len * v)}l19 21`;
                  }).join("")} stroke="#17616a" strokeWidth="3" />
                  <g transform={`translate(0 ${f1(len)})`}>
                    <circle r="74" fill="url(#c-g-teal)" data-p="shine" data-i={i} opacity="0" />
                    <path d="M0 -40C30 -18 27 26 0 34C-27 26 -30 -18 0 -40Z" fill="#1f7d80" />
                    <path d="M0 -22C20 -8 18 20 0 25C-18 20 -20 -8 0 -22Z" fill="#c98a3a" data-p="eye" data-i={i} />
                    <path d="M0 -6C10 0 10 14 0 17C-10 14 -10 0 0 -6Z" fill="#3b1550" />
                  </g>
                </g>
              );
            })}
          </g>
          {/* the bird on the rail */}
          <g data-p="bird">
            <path d="M176 420C180 402 200 398 210 410C222 424 214 446 212 466C210 492 224 504 250 512C292 524 330 548 356 606C366 632 330 650 290 648C236 646 192 622 178 580C166 544 186 500 186 462C186 446 182 440 172 438L142 436Z" fill="#17616a" />
            <path d="M212 466C210 492 224 504 250 512C292 524 330 548 356 606C330 584 290 566 254 560C222 554 204 530 204 498Z" fill="#2f9a98" />
            <path d="M192 402L180 368M198 400L196 364M204 404L212 370" stroke="#2f9a98" strokeWidth="3" />
            <circle cx="180" cy="364" r="6" fill="#ffc777" />
            <circle cx="196" cy="359" r="6" fill="#ffc777" />
            <circle cx="213" cy="366" r="6" fill="#ffc777" />
            <circle cx="192" cy="420" r="4.5" fill="#fff4d9" />
            <path d="M262 646V664M286 648V664" stroke="#c98a4a" strokeWidth="5" />
          </g>
          {(["a", "b"] as const).map((k) => (
            <g key={k} data-p={`ring-${k}`} transform={`translate(${k === "a" ? 214 : 388} 300)`}>
              <circle r="52" stroke="#8a4a2c" strokeWidth="13" />
              <circle r="52" stroke="#ffc35c" strokeWidth="8" />
              <path d="M-36 -38A52 52 0 0 1 20 -48" stroke="#fff4d9" strokeWidth="4" strokeLinecap="round" />
              {k === "b" && <path d="M-15 -66L-8 -76H8L15 -66L0 -50Z" fill="#e9fffb" />}
            </g>
          ))}
          <g data-p="ring-over" transform="translate(214 300)" opacity="0">
            <path d="M52 -6A52 52 0 0 0 30 -42" stroke="#8a4a2c" strokeWidth="13" />
            <path d="M52 -6A52 52 0 0 0 30 -42" stroke="#ffc35c" strokeWidth="8" />
          </g>
          <g data-p="flare">
            <circle r="120" fill="url(#c-g-ivory)" />
            <path d="M0 -92L5 -5L92 0L5 5L0 92L-5 5L-92 0L-5 -5Z" fill="#fff" />
          </g>
        </>
      }
    />
  );
}

/* ---------- Birthdays: the little balcony ---------- */
export function Birthdays() {
  const pane = arch(110, 420, 280, 210, 4, 0.5);
  const draw: Draw = (l) => {
    const q = (a: string, b: string) => (l ? b : a);
    const tier = (x: number, y: number, w: number, h: number, c: string) => (
      <>
        <path d={`M${x} ${y}H${x + w}V${y + h}H${x}Z`} fill={c} />
        <path d={`M${x - 4} ${y - 4}H${x + w + 4}V${y + 12}${Array.from({ length: Math.round(w / 22) }, () => `q-11 ${20} -22 0`).join("")}Z`} fill={q("#7c4a58", "#fff4e0")} />
        <Beads d={`M${x + 10} ${y + h - 12}H${x + w - 6}`} w={8} gap={2.2} c={q("#8a4a2c", "#ffdf9c")} />
      </>
    );
    return (
      <>
        <path d="M50 40H450V436H50Z" fill={q("#32163a", "#9c4a35")} />
        <path d="M64 54H436V436" stroke={q("#54284e", "#ffc777")} strokeWidth="4" />
        <path d={merlons(40, 44, 420, 9, 40)} fill={q("#38193a", "#b65a3c")} />
        <path d={pane} fill={q("#170a20", "url(#c-l-bir)")} stroke={q("#6b3457", "#ffe6ad")} strokeWidth="7" />
        {tier(158, 330, 184, 92, q("#5a2338", "#d8445f"))}
        {tier(196, 262, 108, 72, q("#4a2142", "#e8a13c"))}
        <path d="M18 416H482L466 444H34Z" fill={q("#54284e", "#ffcf7d")} />
        <path d="M36 444H464V530H36Z" fill={q("#2c1333", "#7e3a34")} />
        <Jali x={52} y={456} w={396} h={66} c={q("#4a2142", "#ffb760")} s={33} />
        <path d="M26 530H474L436 566H64Z" fill={q("#3d1b3c", "#a9512f")} />
      </>
    );
  };
  return (
    <Room
      id="bir"
      box={[500, 570]}
      at={[250, 220]}
      r={[110, 720]}
      glow="rgb(255 190 80 / .55)"
      draw={draw}
      over={
        <>
          {[-1, 1].map((s) => (
            <path key={s} data-p="ribbon" pathLength={1} strokeDasharray="1 1" d={`M${250 + s * 90} 330C${250 + s * 250} 330 ${250 + s * 260} 200 ${250 + s * 190} 200C${250 + s * 130} 200 ${250 + s * 150} 280 ${250 + s * 220} 270C${250 + s * 330} 250 ${250 + s * 330} 110 ${250 + s * 250} 90C${250 + s * 200} 80 ${250 + s * 190} 140 ${250 + s * 240} 140C${250 + s * 330} 140 ${250 + s * 350} 20 ${250 + s * 300} -40`} stroke={s < 0 ? "#ff8f9a" : "#ffc35c"} strokeWidth="6" strokeLinecap="round" />
          ))}
          {[210, 230, 250, 270, 290].map((x, i) => (
            <g key={x} transform={`translate(${x} 258)`}>
              <path d="M0 0V-42" stroke={["#d98aa0", "#9fd6cc", "#ffd58c", "#c9a0d8", "#f0a07a"][i]} strokeWidth="7" />
              <g transform="translate(0 -44)">
                <g data-p="flame" data-i={i}>
                  <circle r="64" cy="-16" fill="url(#c-g-gold)" />
                  <path d={flame} fill="#ffd27a" transform="scale(.76)" />
                  <path d={flame} fill="#fff" transform="translate(0 -2) scale(.38)" />
                </g>
              </g>
            </g>
          ))}
        </>
      }
    />
  );
}

/* ---------- Parties: the rooftop ---------- */
function Chhatri({ x, y, w, h, q }: { x: number; y: number; w: number; h: number; q: (a: string, b: string) => string }) {
  return (
    <>
      <path d={dome(x + w * 0.08, y, w * 0.84)} fill={q("#4b2039", "#8a3f86")} />
      <path d={`M${x + w / 2} ${f1(y - w * 0.92)}V${f1(y - w * 1.16)}`} stroke={q("#7c4a58", "#ffd58c")} strokeWidth="5" />
      <circle cx={x + w / 2} cy={f1(y - w * 1.02)} r={f1(w * 0.026)} fill={q("#7c4a58", "#ffd58c")} />
      <path d={`M${x - w * 0.06} ${y}H${x + w * 1.06}L${x + w} ${y + 24}H${x}Z`} fill={q("#5f2b48", "#d06a9a")} />
      {[0, 0.31, 0.62, 0.93].map((k) => (
        <path key={k} d={`M${f1(x + k * w)} ${y + 24}h${f1(w * 0.07)}v${h - 24}h${f1(-w * 0.07)}Z`} fill={q("#421c38", "#a2508e")} />
      ))}
      {[0.07, 0.38, 0.69].map((k) => (
        <path key={k} d={`M${f1(x + k * w)} ${y + 24}h${f1(w * 0.24)}v${f1(w * 0.14)}q0 ${f1(-w * 0.1)} ${f1(-w * 0.12)} ${f1(-w * 0.1)}q${f1(-w * 0.12)} 0 ${f1(-w * 0.12)} ${f1(w * 0.1)}Z`} fill={q("#421c38", "#a2508e")} />
      ))}
    </>
  );
}

export const wires: [number, number, number, number, number][] = [
  [170, 214, 1010, 250, 70],
  [250, 340, 1010, 250, 120],
  [1010, 250, 1330, 190, 40],
  [-40, 300, 170, 214, 30],
];

export function Parties() {
  const arms = ["M-24 -106L-60 -146L-48 -204M24 -106L62 -142L58 -204", "M-24 -106L-66 -96L-88 -136M24 -106L52 -154L36 -208", "M-24 -106L-54 -152L-20 -196M24 -106L56 -150L22 -198", "M-24 -106L-58 -66L-30 -34M24 -106L58 -158L78 -208"];
  const crowd: [number, number, number, boolean][] = [
    [392, 0.92, 0, false],
    [470, 1.06, 1, true],
    [566, 0.98, 2, false],
    [648, 1.12, 3, true],
    [748, 0.94, 0, true],
    [830, 1.08, 1, false],
    [918, 0.96, 2, true],
    [1190, 1.02, 3, false],
    [1268, 0.95, 0, true],
  ];
  const draw: Draw = (l) => {
    const q = (a: string, b: string) => (l ? b : a);
    return (
      <>
        <Chhatri x={30} y={270} w={250} h={360} q={q} />
        <Chhatri x={950} y={330} w={150} h={300} q={q} />
      </>
    );
  };
  return (
    <>
      <span data-p="cursor" className="c-cursor" />
      <Room
        id="par"
        box={[1300, 720]}
        at={[660, 420]}
        r={[120, 1500]}
        glow="rgb(200 90 220 / .5)"
        draw={draw}
        over={
          <>
            {([
              420, 700, 900,
            ] as const).map((x, i) => (
              <g key={x} transform={`translate(${x} 620)`}>
                <path data-p="beam" data-i={i} d="M-16 0L-130 -900H130L16 0Z" fill={`url(#c-beam-${i})`} opacity="0" />
              </g>
            ))}
            {crowd.map(([x, s, pose, bun], i) => (
              <g key={x} transform={`translate(${x} 640) scale(${s})`}>
                <g data-p="dancer" data-i={i}>
                  <g fill="#2b1230" stroke="#2b1230">
                    <circle cy="-152" r="20" stroke="none" />
                    {bun && <circle cx="-17" cy="-164" r="11" stroke="none" />}
                    <path d="M-32 10C-36 -50 -40 -92 -26 -110C-12 -124 12 -124 26 -110C40 -92 36 -50 32 10Z" stroke="none" />
                    <path d={arms[pose]} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </g>
                  <g data-p="rim" data-i={i} opacity="0" stroke={["#ff5fa2", "#ffc35c", "#4fd0c8", "#c48bff"][i % 4]} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d="M-15 -165A20 20 0 0 1 19 -158M27 -108C40 -92 36 -50 32 10" />
                    <path d={arms[pose]} transform="translate(5 -5)" />
                  </g>
                </g>
              </g>
            ))}
            <path d="M-20 616H1340V720H-20Z" fill="#33163a" />
            <path d={merlons(-20, 618, 1360, 34, 30)} fill="#33163a" />
            <path d="M-20 624H1340" stroke="#7c4a58" strokeWidth="4" />
            <Jali x={0} y={640} w={1320} h={64} c="#4d2348" s={33} />
            {wires.map(([x1, y1, x2, y2, d], i) => (
              <path key={i} d={swag(x1, y1, x2, y2, d)} stroke="#7c4a58" strokeWidth="2.5" />
            ))}
            {wires.flatMap(([x1, y1, x2, y2, d], w) => {
              const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 64);
              return Array.from({ length: n }, (_, i) => {
                const u = (i + 0.5) / n;
                const x = x1 + (x2 - x1) * u;
                const y = y1 + (y2 - y1) * u + 4 * (d / 2) * u * (1 - u);
                const c = ["gold", "pink", "teal", "violet"][(i + w) % 4];
                return (
                  <g key={`${w}${i}`} transform={`translate(${f1(x)} ${f1(y + 12)})`}>
                    <circle r="9" fill="#8a5a5c" />
                    <g data-p="bulb" data-x={f1(x)} opacity="0">
                      <circle r="46" fill={`url(#c-g-${c})`} />
                      <circle r="9" fill="#fff6e0" />
                    </g>
                  </g>
                );
              });
            })}
          </>
        }
      />
    </>
  );
}

/* ---------- Housewarmings: the great door ---------- */
export function Housewarmings() {
  const gate = arch(150, 760, 400, 400, 5, 0.52);
  const draw: Draw = (l) => {
    const q = (a: string, b: string) => (l ? b : a);
    return (
      <>
        <path d="M40 760V80H660V760Z" fill={q("#34163a", "#a94e2e")} />
        <path d={merlons(40, 82, 620, 11, 50)} fill={q("#34163a", "#c0603a")} />
        <path d="M62 760V104H638V760" stroke={q("#54284e", "#ffc777")} strokeWidth="5" />
        <path d={arch(108, 760, 484, 400, 5, 0.52)} fill={q("#48203f", "#d9743f")} />
        <Rosette x={122} y={176} r={44} c={q("#532748", "#ffb760")} c2={q("#6b3457", "#fff0cf")} />
        <Rosette x={578} y={176} r={44} c={q("#532748", "#ffb760")} c2={q("#6b3457", "#fff0cf")} />
        <path d={gate} fill={q("#170a20", "url(#c-l-door)")} />
        <g clipPath="url(#c-gate)" opacity={l ? 1 : 0}>
          {/* the first room: a lamp, a rangoli and a kalash waiting to be carried in */}
          <path d="M150 640H550V760H150Z" fill="#d9743f" />
          <path d="M150 640H550" stroke="#fff0cf" strokeWidth="4" />
          <path d={arch(204, 640, 84, 520, 3)} fill="#e88a45" stroke="#ffe6ad" strokeWidth="4" />
          <path d={arch(412, 640, 84, 520, 3)} fill="#e88a45" stroke="#ffe6ad" strokeWidth="4" />
          <circle cx="350" cy="450" r="230" fill="url(#c-g-ivory)" />
          <g transform="translate(350 716) scale(1 .34)">
            <circle r="112" fill="#fff0cf" />
            {petalRing(12, 88).map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="22" fill={i % 2 ? "#e2556b" : "#1f7d80"} />
            ))}
            <circle r="58" fill="#ffb84a" />
          </g>
          <path d="M350 540C330 520 328 494 350 474C372 494 370 520 350 540Z" fill="#8a4a2c" />
          <path d="M346 556C322 556 300 540 292 514C318 514 340 530 346 556ZM354 556C378 556 400 540 408 514C382 514 360 530 354 556ZM350 552C330 536 322 512 328 488C346 500 354 526 350 552ZM350 552C370 536 378 512 372 488C354 500 346 526 350 552Z" fill="#4f7a4a" />
          <path d="M322 560H378L370 578C402 596 408 640 384 672H316C292 640 298 596 330 578Z" fill="#a9512f" />
          <path d="M306 618Q350 636 394 618M316 672H384L376 688H324Z" stroke="#ffd58c" strokeWidth="6" fill="#c8623a" />
        </g>
        <path d="M100 760H600V792H100ZM60 792H640V828H60ZM16 828H684V868H16Z" fill={q("#3d1b3c", "#c8623a")} />
        <path d="M100 762H600M60 794H640M16 830H684" stroke={q("#5f2b48", "#ffdf9c")} strokeWidth="4" />
      </>
    );
  };
  return (
    <Room
      id="hou"
      box={[700, 900]}
      at={[350, 620]}
      r={[90, 1250]}
      glow="rgb(255 150 70 / .55)"
      draw={draw}
      over={
        <>
          <clipPath id="c-gate">
            <path d={gate} />
          </clipPath>
          <path data-p="spill" d="M150 762H550L1010 1240H-160Z" fill="url(#c-l-spill)" opacity="0" />
          <g clipPath="url(#c-gate)">
            {([-1, 1] as const).map((s) => (
              <g key={s} data-p="door" data-side={s} transform={`translate(${s < 0 ? 150 : 550} 0)`}>
                <g transform={s < 0 ? undefined : "scale(-1 1)"}>
                  <path d="M0 160H200V760H0Z" fill="url(#c-l-wood)" />
                  <path d="M198 160V760" stroke="#c98a4a" strokeWidth="4" />
                  {[0, 1, 2, 3].map((r) =>
                    [0, 1].map((c) => (
                      <g key={`${r}${c}`} transform={`translate(${22 + c * 84} ${250 + r * 124})`}>
                        <path d="M0 0H72V108H0Z" stroke="#a05a34" strokeWidth="4" />
                        <path d="M36 18L56 54L36 90L16 54Z" fill="#8a3f2a" />
                        <circle cx="36" cy="54" r="7" fill="#ffc35c" />
                      </g>
                    )),
                  )}
                  <circle cx="178" cy="540" r="15" stroke="#ffc35c" strokeWidth="6" />
                </g>
              </g>
            ))}
          </g>
          <path d={gate} stroke="#c98a4a" strokeWidth="8" />
          <g data-p="toran">
            <Beads d={swag(160, 424, 540, 424, 50)} w={22} gap={0.9} c="#c8623a" />
            <Beads d={swag(160, 424, 540, 424, 50)} w={12} gap={1.65} c="#ffc35c" />
            {Array.from({ length: 9 }, (_, i) => {
              const u = (i + 0.5) / 9;
              return <path key={i} data-p="leaf" d="M0 0C15 16 13 46 0 64C-13 46 -15 16 0 0Z" fill={i % 2 ? "#6f9a58" : "#4f6b4a"} transform={`translate(${f1(160 + 380 * u)} ${f1(430 + 200 * u * (1 - u))})`} />;
            })}
          </g>
          {([
            [112, 758, 0.8],
            [588, 758, 0.8],
            [64, 796, 1],
            [636, 796, 1],
            [10, 850, 1.25],
            [690, 850, 1.25],
            [-70, 948, 1.5],
            [790, 940, 1.5],
          ] as const).map(([x, y, s], i) => (
            <Diya key={x} x={x} y={y} s={s} l i={i} />
          ))}
        </>
      }
    />
  );
}

/* ---------- Anniversaries: the garden swing ---------- */
const Rose = ({ r, c }: { r: number; c: [string, string, string] }) => (
  <>
    {Array.from({ length: 7 }, (_, i) => (
      <ellipse key={i} cy={-r * 0.58} rx={r * 0.4} ry={r * 0.52} fill={i % 2 ? c[0] : c[1]} transform={`rotate(${f1(i * 51.4)})`} />
    ))}
    {Array.from({ length: 5 }, (_, i) => (
      <ellipse key={i} cy={-r * 0.3} rx={r * 0.24} ry={r * 0.32} fill={c[2]} transform={`rotate(${i * 72 + 20})`} />
    ))}
    <circle r={r * 0.17} fill="#fff4d9" />
  </>
);

export function Anniversaries() {
  const q0 = rng(12);
  const posts = "M300 590V250C300 90 700 90 700 250V590";
  const vineA = "M286 590C340 540 262 490 302 430C340 372 264 330 300 250C340 140 420 170 500 128C560 98 600 150 660 160";
  const vineB = "M714 590C660 540 738 490 698 430C660 372 736 330 700 250C660 140 580 170 500 128C440 98 400 150 340 160";
  const spots: [number, number, number, number, number][] = [
    [296, 500, 26, 0.16, 0],
    [706, 506, 24, 0.18, 1],
    [312, 392, 34, 0.34, 1],
    [690, 384, 36, 0.36, 0],
    [292, 268, 40, 0.54, 0],
    [706, 262, 42, 0.56, 1],
    [368, 160, 46, 0.72, 1],
    [634, 156, 48, 0.74, 0],
    [500, 116, 74, 0.86, 0],
    [440, 128, 40, 0.84, 1],
    [566, 126, 42, 0.88, 1],
  ];
  return (
    <Room
      id="ann"
      box={[1000, 620]}
      at={[500, 330]}
      r={[290, 1500]}
      glow="rgb(170 215 90 / .42)"
      draw={(l) => {
        const q = (a: string, b: string) => (l ? b : a);
        return (
          <>
            {/* clipped hedges */}
            <path d="M-20 620V430C40 380 90 420 110 450C130 360 200 350 236 430C262 470 262 560 258 620Z" fill={q("#26223a", "#3f5f3c")} />
            <path d="M1020 620V400C960 350 900 390 890 440C860 370 780 380 760 450C742 500 744 570 748 620Z" fill={q("#26223a", "#4f6b4a")} />
            <path d="M820 440L850 220L880 440ZM128 450L156 250L184 450Z" fill={q("#2b2742", "#5e7f52")} />
            <path d="M-900 604C-500 580 0 566 200 578C400 590 800 568 1300 570V760H-900Z" fill={q("#17132a", "#2f4a36")} />
            <path d={posts} stroke={q("#54284e", "#ffdf9c")} strokeWidth="13" />
            <path d="M330 590V262C330 130 670 130 670 262V590" stroke={q("#43203f", "#d9a05a")} strokeWidth="5" />
          </>
        );
      }}
      over={
        <>
          {/* a swing for two */}
          <g data-p="swing">
            <path d="M400 150V452M600 150V452" stroke="#c98a4a" strokeWidth="4" strokeDasharray="10 5" />
            <path d="M372 452H628L618 480H382Z" fill="#8a3f2a" />
            <path d="M372 452H628" stroke="#ffc777" strokeWidth="5" />
            <path d="M388 450V392Q500 360 612 392V450Z" fill="#6a2c44" />
            <path d="M388 392Q500 360 612 392" stroke="#c98a4a" strokeWidth="5" />
            <rect x="404" y="408" width="62" height="46" rx="14" fill="#c8623a" transform="rotate(-8 435 431)" />
            <rect x="534" y="408" width="62" height="46" rx="14" fill="#e2a04a" transform="rotate(9 565 431)" />
          </g>
          {[vineA, vineB].map((d, i) => (
            <g key={i}>
              <path data-p="vine" pathLength={1} strokeDasharray="1 1" d={d} stroke={i ? "#8fae5c" : "#6f9a58"} strokeWidth="8" strokeLinecap="round" />
              <path data-p="spark" data-i={i} pathLength={1} strokeDasharray=".06 1" d={d} stroke="#f6ffd2" strokeWidth="6" strokeLinecap="round" opacity="0" />
            </g>
          ))}
          {Array.from({ length: 22 }, (_, i) => {
            const side = i % 2 ? 1 : -1;
            const v = i / 22;
            const y = 560 - v * 400;
            const x = 500 + side * (v > 0.72 ? 200 - (v - 0.72) * 560 : 204 + Math.sin(i * 1.9) * 14);
            return (
              <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(side * (50 + q0() * 70))})`}>
                <path data-p="leafy" data-at={f1(v * 10) / 10} d="M0 0C15 -12 15 -36 0 -52C-15 -36 -15 -12 0 0Z" fill={["#6f9a58", "#8fae5c", "#4f7a4a"][i % 3]} />
              </g>
            );
          })}
          {spots.map(([x, y, r, at, k]) => (
            <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
              <circle r={r * 2.4} fill="url(#c-g-rose)" data-p="aura" data-at={at} opacity="0" />
              <g data-p="bloom" data-at={at}>
                <Rose r={r} c={k ? ["#fff0dc", "#ffdcc0", "#ffc18a"] : ["#e2556b", "#ff8f9a", "#ffd0bf"]} />
              </g>
            </g>
          ))}
        </>
      }
    />
  );
}

/** Scattered stars, stronger near the top. */
export function Stars({ n, w, h, seed }: { n: number; w: number; h: number; seed: number }) {
  const q = rng(seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const y = q() * q() * h;
        return <circle key={i} cx={f1(q() * w)} cy={f1(y)} r={f1(0.5 + q() * 1.6)} fill="#fff4d9" opacity={f1(0.3 + q() * 0.6)} />;
      })}
    </>
  );
}

export const petalRing = (n: number, r: number) => Array.from({ length: n }, (_, i) => polar(r, (i * 360) / n));
