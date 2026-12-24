import type { CSSProperties, ReactNode } from "react";
import { f1, rope } from "../geom";
import { Bloom, burst, Cut, Dhol, Elephant, ink, paper, Parasol, scallop, snip, type P } from "./art";

/** An onion dome with its foot at 0,0, cut in short snips. */
function onion(w: number, h: number) {
  const side = Array.from({ length: 10 }, (_, i) => {
    const t = i / 10;
    return [(w / 2) * Math.pow(Math.cos((t * Math.PI) / 2), 0.86) * (1 + 0.5 * Math.sin(Math.PI * t) * (1 - t)), -h * 0.86 * t] as const;
  });
  return `M${side.map(([x, y]) => `${f1(-x)} ${f1(y)}`).join("L")}L0 ${-h}L${[...side].reverse().map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}Z`;
}
const arch = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + w * 0.52}L${f1(x + w * 0.1)} ${f1(y + w * 0.26)}L${f1(x + w * 0.28)} ${f1(y + w * 0.08)}L${x + w / 2} ${y}L${f1(x + w * 0.72)} ${f1(y + w * 0.08)}L${f1(x + w * 0.9)} ${f1(y + w * 0.26)}L${x + w} ${f1(y + w * 0.52)}V${y + h}Z`;

/**
 * One standing sheet. `x` is its middle and `y` its foot, in stage units;
 * `depth` is how far away it is, which decides how fast it comes past.
 */
const Stand = ({ box, x, y, w, depth, at, children }: { box: [number, number]; x: number; y: number; w: number; depth: number; at: number; children: ReactNode }) => (
  <div data-stand="" data-depth={depth} data-at={at} className="b-stand" style={{ left: `calc(50% + ${x - w / 2} * var(--k))`, top: `calc(var(--o) + ${f1(y - (w * box[1]) / box[0])} * var(--k))`, width: `calc(${w} * var(--k))` }}>
    <svg viewBox={`0 0 ${box.join(" ")}`} fill="none">
      {children}
    </svg>
  </div>
);

const Sky = () => (
  <>
    {(
      [
        [318, 26, "rose"],
        [272, 22, "coral"],
        [222, 18, "gold"],
        [172, 15, "lemon"],
      ] as [number, number, P][]
    ).map(([r, n, c], i) => (
      <Cut key={r} d={scallop(r, n, 0.08, i + 4)} c={c} lift={8} transform="translate(330 330)" print={i === 1 ? "stripe" : undefined} tone="#ffd257" op={0.4} />
    ))}
  </>
);

const Hills = () => (
  <>
    {(
      [
        [70, 210, 120, "teal"],
        [250, 236, 110, "aqua"],
        [470, 200, 130, "teal"],
        [690, 236, 116, "aqua"],
        [860, 206, 126, "teal"],
      ] as [number, number, number, P][]
    ).map(([x, y, r, c], i) => (
      <Cut key={x} d={scallop(r, 13, 0.1, i + 7)} c={c} print={c === "teal" ? "scale" : "wave"} tone={c === "teal" ? "#3d7244" : "#ffd257"} op={0.36} lift={7} transform={`translate(${x} ${y})`} />
    ))}
  </>
);

const Palace = () => (
  <>
    <Cut d={onion(190, 150)} c="lilac" print="dots" tone="#fff3da" op={0.5} transform="translate(320 176)" lift={7} />
    <Cut d={onion(100, 92)} c="gold" transform="translate(60 172)" />
    <Cut d={onion(100, 92)} c="aqua" transform="translate(580 172)" />
    <Cut d={burst(8, 17, 7, 3)} c="lemon" lift={3} transform="translate(320 20)" />
    <Cut d={burst(8, 12, 5, 5)} c="cream" lift={2} transform="translate(60 76)" />
    <Cut d={burst(8, 12, 5, 7)} c="cream" lift={2} transform="translate(580 76)" />
    <Cut d="M104 410V214H176V174H464V214H536V410Z" c="pink" print="dots" tone="#fff3da" op={0.26} lift={8} />
    <Cut d="M8 410V170H112V410Z" c="coral" print="stripe" tone="#ffd257" op={0.42} lift={7} />
    <Cut d="M528 410V170H632V410Z" c="coral" print="stripe" tone="#ffd257" op={0.42} lift={7} />
    <path d="M176 192H464V206H176ZM8 188H112V202H8ZM528 188H632V202H528Z" fill={paper.lemon} />
    {[190, 402].map((x, i) => (
      <g key={x}>
        <path d={arch(x, 228, 50, 78)} fill={paper.cream} />
        <path d={arch(x + 7, 238, 36, 68)} fill={i ? paper.teal : paper.plum} />
      </g>
    ))}
    {[36, 556].map((x) => (
      <g key={x}>
        <path d={arch(x, 226, 48, 76)} fill={paper.plum} />
        <path d={arch(x, 322, 48, 76)} fill={paper.cream} />
      </g>
    ))}
    {[136, 480].map((x) => (
      <path key={x} d={arch(x, 330, 38, 80)} fill={paper.rose} />
    ))}
    <Cut d={arch(258, 238, 124, 172)} c="gold" lift={5} />
    <path d={arch(268, 252, 104, 158)} fill={paper.plum} />
  </>
);

const Tree = () => (
  <>
    <Cut d="M92 330L100 190H122L132 330Z" c="rust" lift={5} />
    <Cut d={scallop(98, 13, 0.12, 5)} c="leaf" print="wave" tone="#ffd257" op={0.3} transform="translate(112 118)" lift={8} />
    <Cut d={scallop(58, 10, 0.14, 8)} c="mint" transform="translate(96 104)" lift={5} />
    {[
      [70, 78],
      [122, 74],
      [150, 130],
      [84, 150],
    ].map(([x, y]) => (
      <path key={x} d={scallop(13, 7, 0.18, x)} fill={paper.pink} transform={`translate(${x} ${y})`} />
    ))}
  </>
);
const Palm = () => (
  <>
    <Cut d="M104 400L118 160H138L150 400Z" c="rust" print="stripe" tone="#ffd257" op={0.3} lift={5} />
    {[-108, -74, -36, 2, 40, 78, 112].map((a, i) => (
      <Cut key={a} d={snip(132, 25, i + 12, 0.62)} c={i % 2 ? "teal" : "leaf"} print={i % 2 ? undefined : "scale"} tone="#0f6a73" lift={5} transform={`translate(128 160) rotate(${a})`} />
    ))}
    <Cut d={scallop(20, 8, 0.14, 3)} c="gold" lift={3} transform="translate(128 164)" />
  </>
);

const Gate = () => (
  <>
    <Cut d="M6 412V150L40 74L112 26L230 8L348 26L420 74L454 150V412H354V194L332 146L286 118L230 108L174 118L128 146L106 194V412Z" c="gold" print="bandhani" tone="#fff3da" op={0.8} lift={11} />
    <Cut d="M106 412V194L128 146L174 118L230 108L286 118L332 146L354 194V412H336V200L318 158L278 134L230 126L182 134L142 158L124 200V412Z" c="pink" lift={0} />
    {[0, 1].map((s) => (
      <Cut key={s} d={s ? "M362 412V232H446V412Z" : "M14 412V232H98V412Z"} c="teal" print="stripe" tone="#3db5ab" op={0.7} lift={0} />
    ))}
    {Array.from({ length: 13 }, (_, i) => {
      const [x, y] = rope(34, 168, 426, 168, 62, i / 12);
      return <Cut key={i} d={scallop(15, 8, 0.16, i + 3)} c={(["coral", "lemon", "pink"] as P[])[i % 3]} lift={4} transform={`translate(${f1(x)} ${f1(y)})`} />;
    })}
    <Bloom x={230} y={52} r={62} c={["pink", "blush", "gold"]} seed={5} n={10} />
    <Bloom x={34} y={156} r={48} c={["lilac", "cream", "pink"]} seed={9} n={8} />
    <Bloom x={428} y={160} r={44} c={["coral", "lemon", "cream"]} seed={13} n={8} />
  </>
);

const Hedge = ({ flip }: { flip?: boolean }) => (
  <g transform={flip ? "translate(420 0) scale(-1 1)" : undefined}>
    {(
      [
        [120, -52, 190, "leaf"],
        [250, -14, 170, "teal"],
        [70, -18, 200, "mint"],
        [330, 30, 150, "leaf"],
      ] as [number, number, number, P][]
    ).map(([x, a, l, c], i) => (
      <Cut key={x} d={snip(l, l * 0.25, i + 30, 0.62)} c={c} lift={6} transform={`translate(${x} 260) rotate(${a})`} />
    ))}
    <Bloom x={84} y={170} r={92} c={flip ? ["teal", "aqua", "lemon"] : ["coral", "lemon", "pink"]} seed={flip ? 22 : 17} n={10} />
    <Bloom x={226} y={206} r={66} c={["pink", "blush", "gold"]} seed={27} n={9} />
    <Bloom x={334} y={236} r={42} c={["lilac", "cream", "pink"]} seed={31} n={8} />
  </g>
);

/** The main scroll scene: a book opens, a celebration stands up out of it, and you walk in through the door. */
export function Book() {
  return (
    <section className="b-book">
      <div className="b-stage">
        <div className="b-pages">
        <div className="b-tome">
          <div className="b-spread">
            <div aria-hidden="true" className="b-half b-half-r">
              <svg viewBox="0 0 420 520" fill="none">
                <path d="M0 0H420V520H0Z" fill={paper.cream} />
                <path d="M0 26H394V494H0" stroke={paper.gold} strokeWidth="7" />
                <path d="M0 42H378V478H0" stroke={paper.pink} strokeWidth="2.5" />
                <path d="M0 0H60V520H0Z" fill="#3b0f24" opacity=".08" />
              </svg>
            </div>
            <div className="b-leaf">
              <div aria-hidden="true" className="b-half b-leaf-in">
                <svg viewBox="0 0 420 520" fill="none">
                  <path d="M0 0H420V520H0Z" fill={paper.cream} />
                  <path d="M420 26H26V494H420" stroke={paper.gold} strokeWidth="7" />
                  <path d="M420 42H42V478H420" stroke={paper.pink} strokeWidth="2.5" />
                  <path d="M360 0H420V520H360Z" fill="#3b0f24" opacity=".08" />
                </svg>
              </div>
              <div data-cover="" className="b-half b-cover">
                <svg viewBox="0 0 420 520" fill="none" aria-hidden="true">
                  <path d="M0 0H420V520H0Z" fill={paper.teal} />
                  <path d="M0 0H420V520H0Z" fill={ink("bloom", paper.aqua)} opacity=".3" />
                  <path d="M0 0H46V520H0Z" fill={paper.plum} />
                  <path d="M66 20H400V500H66Z" stroke={paper.gold} strokeWidth="7" />
                  <Bloom x={300} y={394} r={126} c={["pink", "blush", "gold"]} seed={41} n={11} />
                  <Bloom x={128} y={446} r={58} c={["coral", "lemon", "cream"]} seed={45} n={8} />
                  <Cut d={snip(120, 30, 5, 0.62)} c="mint" lift={5} transform="translate(196 470) rotate(-62)" />
                </svg>
                <p className="display">
                  Once upon <span>an invitation</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        </div>
        <div aria-hidden="true" className="b-pop">
          <Stand box={[660, 330]} x={0} y={42.4} w={82} depth={6} at={0}>
            <Sky />
          </Stand>
          <Stand box={[930, 240]} x={0} y={43.6} w={98} depth={4.4} at={0.1}>
            <Hills />
          </Stand>
          <Stand box={[640, 410]} x={0} y={45} w={66} depth={3.4} at={0.2}>
            <Palace />
          </Stand>
          <i data-door="" className="b-door" />
          <Stand box={[230, 330]} x={-34} y={47} w={19} depth={2.7} at={0.36}>
            <Tree />
          </Stand>
          <Stand box={[260, 400]} x={33.6} y={47.4} w={21} depth={2.6} at={0.42}>
            <Palm />
          </Stand>
          <Stand box={[462, 412]} x={0} y={49.4} w={37} depth={2.1} at={0.5}>
            <Gate />
          </Stand>
          <Stand box={[720, 620]} x={-31} y={53} w={26} depth={1.7} at={0.66}>
            <Elephant />
          </Stand>
          <Stand box={[300, 560]} x={36} y={53} w={12.6} depth={1.72} at={0.72}>
            <Parasol c={["teal", "gold"]} d="bandhani" />
          </Stand>
          <Stand box={[520, 420]} x={25.4} y={53.6} w={15} depth={1.62} at={0.78}>
            <Dhol />
          </Stand>
          <Stand box={[420, 262]} x={-37} y={57} w={31} depth={1.4} at={0.84}>
            <Hedge />
          </Stand>
          <Stand box={[420, 262]} x={40} y={57} w={28} depth={1.36} at={0.88}>
            <Hedge flip />
          </Stand>
        </div>
        <svg aria-hidden="true" data-festoon="" className="b-festoon" viewBox="0 0 1000 200" fill="none">
          {(
            [
              [-20, 10, 340, 26, 64],
              [340, 26, 700, 18, 82],
              [700, 18, 1020, 4, 58],
            ] as const
          ).map(([x1, y1, x2, y2, sag], k) => (
            <g key={x1}>
              {Array.from({ length: 13 }, (_, i) => {
                const [x, y] = rope(x1, y1, x2, y2, sag / 2, i / 12);
                return i % 2 ? (
                  <Cut key={i} d="M-15 -4L15 -3L1 38Z" c={(["cream", "lemon", "aqua"] as P[])[(i + k) % 3]} lift={4} transform={`translate(${f1(x)} ${f1(y)})`} />
                ) : (
                  <Cut key={i} d={scallop(14, 8, 0.16, i + k)} c={(["gold", "lilac", "coral"] as P[])[(i / 2 + k) % 3]} lift={4} transform={`translate(${f1(x)} ${f1(y)})`} />
                );
              })}
            </g>
          ))}
          <Bloom x={340} y={26} r={44} c={["gold", "lemon", "coral"]} seed={51} n={9} />
          <Bloom x={700} y={18} r={38} c={["lilac", "cream", "gold"]} seed={53} n={8} />
        </svg>
        <svg aria-hidden="true" className="b-scraps" viewBox="-500 -500 1000 1000" fill="none">
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} data-scrap={i}>
              <Cut d={i % 3 ? snip(46 + (i % 4) * 14, 15 + (i % 3) * 4, i + 2, 0.62) : scallop(18 + (i % 4) * 5, 8, 0.16, i)} c={(["pink", "gold", "teal", "coral", "lilac", "leaf"] as P[])[i % 6]} lift={5} />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}

/** Paper house fronts for the baraat's street. */
const fronts: { x: number; w: number; h: number; c: P; roof: P; win: P }[] = [
  { x: 37, w: 13, h: 25, c: "lilac", roof: "plum", win: "cream" },
  { x: 49, w: 16, h: 33, c: "coral", roof: "pink", win: "plum" },
  { x: 64, w: 12, h: 24, c: "aqua", roof: "teal", win: "cream" },
  { x: 75, w: 15, h: 36, c: "pink", roof: "gold", win: "plum" },
  { x: 89, w: 13, h: 27, c: "mint", roof: "leaf", win: "teal" },
];
export const Street = () => (
  <div aria-hidden="true" className="b-street">
    {fronts.map(({ x, w, h, c, roof, win }, i) => {
      const W = w * 10;
      const H = h * 10;
      const cols = w > 14 ? 3 : 2;
      const gap = W / cols;
      return (
        <svg key={x} data-house="" viewBox={`0 0 ${W} ${H}`} fill="none" style={{ "--x": x, "--w": w } as CSSProperties}>
          {i % 2 ? (
            <Cut d={onion(W * 0.6, 62)} c={roof} lift={4} transform={`translate(${W / 2} 72)`} />
          ) : (
            Array.from({ length: 4 }, (_, k) => <Cut key={k} d={scallop(W / 7, 9, 0.12, k + i)} c={roof} lift={3} transform={`translate(${(W * (k + 0.5)) / 4} 62)`} />)
          )}
          <Cut d={`M4 ${H}V66H${W - 4}V${H}Z`} c={c} lift={6} print={i % 2 ? "stripe" : "dots"} tone="#fff3da" op={0.28} />
          <path d={`M0 66H${W}V80H0Z`} fill={paper[roof]} />
          {Array.from({ length: cols * Math.floor((H - 110) / 70) }, (_, k) => (
            <path key={k} d={arch(f1(gap * (k % cols) + gap / 2 - 13), 100 + Math.floor(k / cols) * 70, 26, 44)} fill={paper[win]} />
          ))}
        </svg>
      );
    })}
  </div>
);

/** Three scalloped sheets that fan out as the next room arrives. */
export const Sweep = () => (
  <div aria-hidden="true" className="b-sweep">
    <i style={{ "--c": paper.gold } as CSSProperties} />
    <i style={{ "--c": paper.pink } as CSSProperties} />
    <i style={{ "--c": paper.coral } as CSSProperties} />
  </div>
);
