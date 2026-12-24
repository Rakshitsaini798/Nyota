import type { ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";
import { Live } from "../Live";
import { byId, Header, line, Name } from "../shared";
import { Anniversaries, Birthdays, Defs, Engagements, F, Head, Housewarmings, Ink, Parties, Svg, Wash, Weddings, type Kind } from "./art";
import { Garden } from "./Garden";
import { Vine } from "./Vine";

function Hero() {
  const blooms: [Kind, number, number, number, number, number][] = [
    ["leaf", 96, 470, 92, -58, 0.16],
    ["leaf", 60, 560, 84, -104, 0.2],
    ["leaf", 540, 470, 90, 50, 0.18],
    ["leaf", 566, 588, 80, 108, 0.24],
    ["star", 30, 408, 36, 0, 0.34],
    ["daisy", 116, 366, 48, 0, 0.3],
    ["mari-marigold", 88, 510, 62, 0, 0.36],
    ["poppy-terracotta", 552, 408, 74, 20, 0.34],
    ["bud", 606, 300, 46, 22, 0.44],
    ["star", 520, 268, 28, 0, 0.5],
    ["mari-terracotta", 566, 522, 50, 0, 0.42],
    ["bud", 22, 276, 44, -16, 0.46],
  ];
  return (
    <section className="a-hero">
      <Wash shape="wide" hue="rosewood" style={{ left: "38%", top: "-14%", width: "82%", opacity: 0.3 }} />
      <Wash shape="splash" hue="marigold" className="a-hero-gold" style={{ opacity: 0.6 }} />
      <div className="a-hero-text">
        <h2 className="display a-title">
          <span>Your</span> <span>invitation,</span> <em>made into</em> <em>a film</em>
        </h2>
        <p className="a-lead">Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.</p>
        <div className="a-buttons">
          <a href="/create" className="a-btn">
            <Wash shape="stroke" hue="marigold" />
            <span>Create your video</span>
          </a>
          <a href="/templates" className="a-link">
            Browse templates
          </a>
        </div>
      </div>
      <Live scene="a-hero" className="a-env" intro time={1.15}>
        <Svg box="0 0 620 900" className="a-env-back">
          <g data-p="grand" transform="translate(585 96)">
            <Head x={0} y={0} r={330} seed={23} hue="rosewood" />
          </g>
          <path d="M40 480H580V850H40Z" fill="#fff" />
          <path data-p="flap" d="M40 480L290 262Q310 246 330 262L580 480Z" fill="var(--color-rosewood-soft)" stroke="var(--ink)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          <Ink part="stem" d="M150 620C120 540 60 480 34 300" />
          <Ink part="stem" d="M160 620C150 520 130 460 116 376" />
          <Ink part="stem" d="M470 620C500 520 590 460 606 306" />
          <Ink part="stem" d="M462 620C470 480 520 400 520 280" />
          {blooms.map(([k, x, y, r, turn, at], i) => (
            <F key={i} k={k} x={x} y={y} r={r} turn={turn} part="bloom" data-at={at} />
          ))}
        </Svg>
        <div data-p="letter" className="a-letter">
          <div className="a-sheet" />
          <div className="a-slot">
            <VideoSlot video={videos.hero} label="Hero video" />
          </div>
        </div>
        <Svg box="0 0 620 900" className="a-env-front">
          <path d="M40 480L156 612H464L580 480V832Q580 850 562 850H58Q40 850 40 832Z" fill="#fff" />
          <path d="M40 480L156 612H464L580 480V832Q580 850 562 850H58Q40 850 40 832Z" fill="var(--color-rosewood-soft)" opacity=".8" transform="translate(5 4)" />
          <Ink d="M40 480L156 612H464L580 480V832Q580 850 562 850H58Q40 850 40 832ZM46 844L246 612M574 844L374 612" />
          <g transform="translate(310 738)">
            <circle r="40" fill="var(--color-rosewood)" opacity=".88" cx="3" cy="2" />
            <Ink d="M-40 0C-42 -24 -22 -42 2 -40C26 -40 42 -20 40 2C40 26 20 42 -2 40C-24 40 -40 22 -40 0Z" />
            <path d="M0 22C-12 8 -10 -8 0 -22C10 -8 12 8 0 22ZM0 22C-18 18 -26 4 -26 -8C-14 -6 -6 4 0 22ZM0 22C18 18 26 4 26 -8C14 -6 6 4 0 22Z" stroke="#fff" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          </g>
        </Svg>
      </Live>
    </section>
  );
}

const Occ = ({ slug, name, children, time }: { slug: string; name: string; children: ReactNode; time?: number }) => (
  <li className={`a-occ a-${slug}`}>
    <Live scene={`a-${slug}`} href={`/occasions/${slug}`} time={time}>
      {children}
      <Name line={line[slug]}>{name}</Name>
    </Live>
  </li>
);

function Stem({ d, leaves }: { d: string; leaves: [Kind, number, number, number, number, number][] }) {
  return (
    <g data-seg="">
      <Ink part="stem" d={d} w={0.12} />
      {leaves.map(([k, x, y, r, turn, at], i) => (
        <F key={i} k={k} x={x} y={y} r={r} turn={turn} part="leaf" data-at={at} />
      ))}
    </g>
  );
}

function Template({ id, className, hue, blooms }: { id: string; className: string; hue: string; blooms: [Kind, number, number, number, number][] }) {
  const t = byId[id];
  const [w, h] = t.ratio === "9:16" ? [360, 640] : [640, 360];
  const wob = (o: number) => `M${-o} ${2 - o}C${w * 0.3} ${-o - 5} ${w * 0.7} ${-o + 4} ${w + o} ${-o}C${w + o + 4} ${h * 0.3} ${w + o - 4} ${h * 0.7} ${w + o} ${h + o}C${w * 0.6} ${h + o + 5} ${w * 0.3} ${h + o - 4} ${-o} ${h + o}C${-o - 4} ${h * 0.6} ${-o + 4} ${h * 0.3} ${-o} ${2 - o}Z`;
  return (
    <li className={`a-tpl ${className}`}>
      <Live scene="a-template" href={`/templates/${id}`}>
        <span className="a-tpl-art" style={{ display: "block" }}>
          <Wash shape={t.ratio === "9:16" ? "tall" : "wide"} hue={hue} part="wash" className="a-tpl-wash" style={{ opacity: 0.4 }} />
          <svg viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true" className="a-tpl-back">
            {blooms.map(([k, x, y, r, turn], i) => (
              <F key={i} k={k} x={x * w} y={y * h} r={r} turn={turn} part="bloom" />
            ))}
            <path d={wob(16)} fill="#fff" />
            <Ink d={wob(16)} />
            <Ink d={wob(24)} part="line" w={1.2} />
          </svg>
          <canvas data-p="fx" aria-hidden="true" className="a-fx" />
          <VideoSlot video={t} label="Template video" />
        </span>
        <span className="a-tpl-name">
          <em className="display">{t.title}</em>
          <span>{t.occasion}. Placeholder name</span>
        </span>
      </Live>
    </li>
  );
}

export function WorldA() {
  return (
    <div className="dp dp-a">
      <Defs />
      <Header />
      <Hero />
      <section className="a-page">
        <Vine>
          <Stem d="M70 -5C62 3 54 1 53 8C52 16 80 10 90 15C99 20 99 34 95 46" leaves={[["leaf", 57, 1.8, 4.6, -40, 0.16], ["leaf", 60, 11, 4, 160, 0.36], ["star", 70, 12.2, 1.7, 0, 0.46], ["leaf", 82, 12.7, 4.8, 24, 0.6], ["leaf", 97.6, 27, 4.6, 200, 0.82], ["bud", 96.8, 38, 3, 60, 0.92]]} />
          <Stem d="M95 46C91 58 100 82 86 98C74 110 56 106 46 100C36 94 36 82 44 81C51 80 52 90 45 90" leaves={[["leaf", 94, 65, 5, 160, 0.16], ["leaf", 91, 90, 4.6, -130, 0.34], ["star", 77, 103.6, 1.8, 0, 0.48], ["leaf", 64, 105.4, 4.8, -20, 0.6], ["leaf", 50, 102, 5.4, 200, 0.7], ["leaf", 38.4, 91, 4, -60, 0.82], ["bud", 45, 90, 2.6, -100, 0.96]]} />
          <Stem d="M-5 151C1 146 4 149 3 156C-1 178 6 200 20 202C32 204 34 192 44 186" leaves={[["leaf", 1.4, 170, 5, 200, 0.3], ["leaf", 6, 191, 4.6, 120, 0.53], ["star", 20, 202, 1.8, 0, 0.69], ["leaf", 32, 199, 5, 150, 0.83], ["bud", 44, 186, 3, 60, 0.97]]} />
        </Vine>
        <h2 className="display a-h2 a-ask">
          What are you <em>celebrating?</em>
        </h2>
        <ul>
          <Occ slug="weddings" name="Weddings" time={0.75}>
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
          <Occ slug="anniversaries" name="Anniversaries" time={0.75}>
            <Anniversaries />
          </Occ>
        </ul>
      </section>
      <section className="a-templates">
        <h2 className="display a-h2">
          Featured <em>templates</em>
        </h2>
        <a href="/templates" className="a-link">
          View all templates
        </a>
        <ul>
          <Template id="template-1" className="a-tpl-1" hue="rosewood" blooms={[["leaf", 0.02, 0.1, 110, -70], ["leaf", 0.1, 0.02, 90, -20], ["poppy-rosewood", 0, 0.04, 96, 0], ["leaf", 0.98, 0.9, 110, 110], ["mari-marigold", 1, 0.96, 66, 0], ["star", 1.04, 0.84, 34, 0]]} />
          <Template id="template-4" className="a-tpl-2" hue="plum" blooms={[["leaf", 0.96, 0.02, 90, 40], ["poppy-plum", 1, 0.02, 88, 10], ["daisy", 0.86, -0.04, 40, 0], ["leaf", 0, 0.98, 80, -110]]} />
          <Template id="template-6" className="a-tpl-3" hue="leaf" blooms={[["leaf", 0.94, 0.02, 120, 30], ["daisy", 1, 0.03, 84, 0], ["leaf", 0.04, 1, 120, -140], ["poppy-terracotta", 0, 0.98, 92, 0]]} />
        </ul>
      </section>
      <Garden />
    </div>
  );
}
