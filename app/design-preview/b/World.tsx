import type { CSSProperties, ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";
import { f1 } from "../geom";
import { Live } from "../Live";
import { byId, Header, line, Name } from "../shared";
import { Story } from "../Story";
import { Anniversaries, Birthdays, Bloom, burst, Cut, Dhol, Elephant, Engagements, Housewarmings, ink, paper, Parasol, Parties, Prints, scallop, snip, Svg, Trumpet, Weddings, type P } from "./art";
import { Book, Street, Sweep } from "./Book";
import { Parade } from "./Parade";

/** Sheet after sheet of scalloped paper, stacked out from behind the envelope. */
function Layers() {
  const tints = ["#eb9417", "#f2a81d", "#f6b834", "#f2a81d", "#fbc84f", "#f0693c"];
  return (
    <>
      {tints.map((c, i) => {
        const d = scallop(96 - i * 13.4, 30 - i * 4, 0.075 + i * 0.012, i + 3);
        return (
          <g key={c + i} data-ray={i * 9} transform={`translate(23 40) rotate(${i * 9})`}>
            <path d={d} fill="#7a2e08" opacity=".16" transform="translate(.5 .8)" />
            <path d={d} fill={c} />
          </g>
        );
      })}
    </>
  );
}

function Hero() {
  const blooms: { x: number; y: number; r: number; c: [P, P, P]; at: number; n?: number }[] = [
    { x: 70, y: 420, r: 176, c: ["pink", "blush", "gold"], at: 0.16, n: 10 },
    { x: 604, y: 392, r: 128, c: ["teal", "aqua", "lemon"], at: 0.22 },
    { x: 26, y: 150, r: 86, c: ["lilac", "cream", "pink"], at: 0.34, n: 8 },
    { x: 640, y: 196, r: 70, c: ["coral", "lemon", "cream"], at: 0.38, n: 8 },
  ];
  const leaves: [number, number, number, number, P, number][] = [
    [90, 300, 170, -36, "leaf", 0.12],
    [40, 480, 190, -104, "teal", 0.16],
    [560, 300, 180, 40, "leaf", 0.14],
    [590, 470, 170, 100, "mint", 0.2],
    [130, 250, 130, -14, "mint", 0.24],
    [520, 260, 120, 18, "teal", 0.26],
  ];
  return (
    <section className="b-hero">
      <svg className="b-rays" viewBox="0 0 100 58" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Layers />
      </svg>
      <i className="b-lip" />
      <h2 className="display b-title">
        <span>Your invitation,</span> <span>made into</span> <span>a film</span>
      </h2>
      <p className="b-lead">Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.</p>
      <div className="b-buttons">
        <a href="/create" className="b-btn">
          <svg viewBox="-100 -40 200 80" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} d="M0 0L-7 -1L0 -16L7 -1Z" transform={`translate(${f1(Math.cos((i / 14) * 6.283) * 84)} ${f1(Math.sin((i / 14) * 6.283) * 27)}) rotate(${f1((i / 14) * 360 + 90)})`} fill={i % 2 ? paper.pink : paper.teal} />
            ))}
          </svg>
          <span>Create your video</span>
        </a>
        <a href="/templates" className="b-link">
          Browse templates
        </a>
      </div>
      <Live scene="b-hero" className="b-env" intro time={1.1}>
        <Svg box="0 0 620 900" className="b-env-back">
          <Cut d={burst(20, 470, 350, 12)} c="pink" lift={12} transform="translate(310 520)" />
          <Cut d={burst(20, 390, 300, 15)} c="coral" print="stripe" tone="#ffd257" op={0.55} lift={8} transform="translate(310 520)" />
          {leaves.map(([x, y, l, a, c, at], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <g data-p="sprig" data-at={at} data-a={-a}>
                <Cut d={snip(l, l * 0.26, i + 60, 0.62)} c={c} print={i % 2 ? "stripe" : undefined} op={0.2} lift={6} transform={`rotate(${a})`} />
              </g>
            </g>
          ))}
          <Cut d="M36 480H584V850H36Z" c="rose" lift={0} />
          <g data-p="flap">
            <Cut d="M36 482L300 236L320 235L584 482Z" c="rose" print="bandhani" tone="#f2a81d" op={0.6} lift={0} />
          </g>
          {blooms.map(({ x, y, r, c, at, n }, i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <g data-p="bloom" data-at={at} data-dx={(310 - x) * 0.7} data-dy={(620 - y) * 0.7}>
                <Bloom x={0} y={0} r={r} c={c} seed={i * 7 + 2} n={n} />
              </g>
            </g>
          ))}
        </Svg>
        <div data-p="letter" className="b-letter">
          <Svg box="0 0 620 900">
            <Cut d={"M128 44L" + Array.from({ length: 14 }, (_, i) => `${128 + (i + 0.5) * 26} 26L${128 + (i + 1) * 26} 44`).join("L") + "L494 760L126 760Z"} c="cream" lift={10} />
          </Svg>
          <div className="b-slot">
            <VideoSlot video={videos.hero} label="Hero video" />
          </div>
        </div>
        <Svg box="0 0 620 900" className="b-env-front">
          <Cut d="M36 482L158 622H462L584 482L578 852L42 848Z" c="teal" lift={14} />
          <path d="M42 848L250 622H370L578 852Z" fill={paper.aqua} />
          <path d="M42 848L250 622H370L578 852Z" fill={ink("scale", paper.teal)} opacity=".7" />
          <Cut d={scallop(62, 12, 0.14, 4)} c="pink" lift={7} transform="translate(310 730)" />
          <Cut d={scallop(40, 9, 0.16, 6)} c="lemon" lift={4} transform="translate(310 730)" />
          <path d={snip(44, 15, 3, 0.62)} fill={paper.plum} transform="translate(310 752)" />
          <path d={snip(36, 12, 4, 0.62)} fill={paper.plum} transform="translate(310 752) rotate(-50)" />
          <path d={snip(36, 12, 5, 0.62)} fill={paper.plum} transform="translate(310 752) rotate(50)" />
        </Svg>
        <canvas data-p="fx" aria-hidden="true" className="b-fx" />
      </Live>
      <Svg box="0 0 400 400" className="b-hero-corner">
        <Bloom x={200} y={200} r={200} c={["pink", "coral", "lemon"]} seed={44} n={12} />
      </Svg>
    </section>
  );
}

const Occ = ({ slug, name, children }: { slug: string; name: string; children: ReactNode }) => (
  <li className={`b-occ b-${slug}`}>
    <Live scene={`b-${slug}`} href={`/occasions/${slug}`}>
      {children}
      <Name line={line[slug]}>{name}</Name>
    </Live>
  </li>
);

/** A sheet with a scalloped or saw-tooth edge, to sit behind a video. */
function edge(w: number, h: number, m: number, step: number, depth: number, round: boolean) {
  const pts: string[] = [];
  const side = (x1: number, y1: number, x2: number, y2: number, nx: number, ny: number) => {
    const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / step);
    for (let i = 0; i < n; i++) {
      const at = (u: number, o: number) => `${f1(x1 + (x2 - x1) * u + nx * o)} ${f1(y1 + (y2 - y1) * u + ny * o)}`;
      pts.push(at(i / n, 0));
      if (round) pts.push(at((i + 0.2) / n, depth * 0.78), at((i + 0.5) / n, depth), at((i + 0.8) / n, depth * 0.78));
      else pts.push(at((i + 0.5) / n, depth));
    }
  };
  side(-m, -m, w + m, -m, 0, -1);
  side(w + m, -m, w + m, h + m, 1, 0);
  side(w + m, h + m, -m, h + m, 0, 1);
  side(-m, h + m, -m, -m, -1, 0);
  return `M${pts.join("L")}Z`;
}

function Template({ id, className, sheets, blooms, children }: { id: string; className: string; sheets: [P, P, P]; blooms: { x: number; y: number; r: number; c: [P, P, P] }[]; children?: ReactNode }) {
  const t = byId[id];
  const [w, h] = t.ratio === "9:16" ? [360, 640] : [640, 360];
  const mid = `translate(${w / 2} ${h / 2})`;
  const un = `translate(${-w / 2} ${-h / 2})`;
  return (
    <li className={`b-tpl ${className}`}>
      <Live scene="b-template" href={`/templates/${id}`}>
        <span className="b-tpl-art">
          <svg viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
            {(
              [
                [sheets[0], 40, 44, 22, false],
                [sheets[1], 30, 40, 16, true],
                [sheets[2], 14, 30, 11, true],
              ] as const
            ).map(([c, m, step, depth, round], i) => (
              <g key={i} transform={mid}>
                <g data-p={i < 2 ? "sheet" : undefined}>
                  <Cut d={edge(w, h, m, step, depth, round)} c={c} print={i === 1 ? "bandhani" : undefined} tone="#fff3da" lift={9} transform={un} />
                </g>
              </g>
            ))}
            {blooms.map(({ x, y, r, c }, i) => (
              <Bloom key={i} x={x * w} y={y * h} r={r} c={c} seed={i * 9 + 3} part="bloom" n={8} />
            ))}
          </svg>
          <VideoSlot video={t} label="Template video" />
          <canvas data-p="fx" aria-hidden="true" className="b-fx" />
        </span>
        <span className="b-tpl-name">
          <span className="display">{t.title}</span>
          <span>{t.occasion}. Placeholder name</span>
        </span>
        {children}
      </Live>
    </li>
  );
}

const Act = ({ kind, at, w, y = 0, children }: { kind: string; at: number; w: number; y?: number; children: ReactNode }) => (
  <div className="b-act" data-act={kind} data-at={at} style={{ "--w": w, "--y": y, transform: `translate(calc(${at} * var(--v)), 0)` } as CSSProperties}>
    {children}
  </div>
);

export function WorldB() {
  return (
    <Story world="b">
      <Prints />
      <Header />
      <Hero />
      <Book />
      <section className="b-page">
        <h2 className="display b-ask">
          What are you <span>celebrating?</span>
        </h2>
        <ul>
          <Occ slug="weddings" name="Weddings">
            <Weddings />
          </Occ>
          <Occ slug="engagements" name="Engagements">
            <Engagements />
          </Occ>
          <Occ slug="birthdays" name="Birthdays">
            <Birthdays />
          </Occ>
          <Occ slug="parties" name="Parties">
            <Parties />
          </Occ>
          <Occ slug="housewarmings" name="Housewarmings">
            <Housewarmings />
          </Occ>
          <Occ slug="anniversaries" name="Anniversaries">
            <Anniversaries />
          </Occ>
        </ul>
      </section>
      <section className="b-templates">
        <Sweep />
        <svg className="b-templates-print" aria-hidden="true">
          <rect width="100%" height="100%" fill={ink("bloom", paper.aqua)} />
        </svg>
        <h2 className="display">
          <span>Featured</span> templates
        </h2>
        <a href="/templates" className="b-link b-all">
          View all templates
        </a>
        <ul>
          <Template id="template-4" className="b-tpl-1" sheets={["gold", "pink", "cream"]} blooms={[{ x: 0.02, y: 0.02, r: 92, c: ["coral", "lemon", "pink"] }, { x: 1.03, y: 0.94, r: 116, c: ["lilac", "cream", "gold"] }]} />
          <Template id="template-2" className="b-tpl-2" sheets={["coral", "plum", "lemon"]} blooms={[{ x: 1, y: 0.04, r: 120, c: ["pink", "blush", "gold"] }, { x: 0.02, y: 0.96, r: 92, c: ["gold", "cream", "coral"] }]} />
          <Template id="template-3" className="b-tpl-3" sheets={["plum", "gold", "pink"]} blooms={[{ x: 0.98, y: 0, r: 100, c: ["lemon", "coral", "cream"] }]} />
        </ul>
      </section>
      <section className="b-parade">
        <h2 className="display">
          Everyone <span>is coming</span>
        </h2>
        <p>
          And they are bringing your invitation. <span>Move your cursor to the right to hurry them along.</span>
        </p>
        <Street />
        <Parade loop={190}>
          <Act kind="trumpet" at={76} w={19} y={9}>
            <Trumpet />
          </Act>
          <Act kind="parasol" at={62} w={12} y={3}>
            <Parasol c={["pink", "lemon"]} d="stripe" />
          </Act>
          <Act kind="elephant" at={18} w={42}>
            <Elephant />
          </Act>
          <Act kind="parasol" at={4} w={16} y={2}>
            <Parasol c={["teal", "gold"]} d="bandhani" />
          </Act>
          <Act kind="dhol" at={-22} w={22} y={3}>
            <Dhol />
          </Act>
          <Act kind="parasol" at={-38} w={11} y={5}>
            <Parasol c={["plum", "pink"]} d="dots" />
          </Act>
          <Act kind="trumpet" at={108} w={15} y={14}>
            <Trumpet />
          </Act>
        </Parade>
      </section>
    </Story>
  );
}
