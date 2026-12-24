import type { CSSProperties, ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";
import { f1 } from "../geom";
import { Live } from "../Live";
import { byId, Header, line, Name } from "../shared";
import { Story } from "../Story";
import { Anniversaries, arch, Birthdays, dome, Engagements, Housewarmings, Lights, merlons, Parties, seas, shore, Stars, Weddings } from "./art";
import { Lantern, Release } from "./Release";

function Hero() {
  const lanterns: [number, number, number, number][] = [
    [2, 30, 4.6, 0.7],
    [16, 6, 6.4, 1],
    [-9, 58, 3.4, 0.5],
    [78, 12, 8.6, 1.5],
    [90, 44, 5.6, 1],
    [72, 62, 3.8, 0.6],
    [-20, 18, 3, 0.4],
    [97, 4, 3.6, 0.6],
    [10, 78, 5.4, 1.1],
  ];
  return (
    <section className="c-hero">
      <svg className="c-stars" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <Stars n={120} w={1440} h={700} seed={4} />
      </svg>
      <svg className="c-moon" viewBox="-200 -200 800 800" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="400" fill="url(#c-g-gold)" opacity=".5" />
        <circle cx="200" cy="200" r="200" fill="url(#c-moon)" />
        <path d={seas} fill="#e58a55" opacity=".26" />
      </svg>
      <h2 className="display c-title">
        <span>Your</span> <span>invitation,</span> <span>made into</span> <span>a film</span>
      </h2>
      <p className="c-lead">Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.</p>
      <div className="c-buttons">
        <a href="/create" className="c-btn">
          <span>Create your video</span>
        </a>
        <a href="/templates" className="c-link">
          Browse templates
        </a>
      </div>
      <Live scene="c-hero" className="c-env" intro time={1.15}>
        {lanterns.map(([x, y, w, z], i) => (
          <span key={i} data-p="lantern" data-z={z} data-i={i} className="c-lantern" style={{ left: `${x}%`, top: `${y}%`, width: `calc(${w} * var(--u))` }}>
            <Lantern />
          </span>
        ))}
        <canvas data-p="fx" aria-hidden="true" className="c-fx" />
        <div data-p="float" className="c-float">
          <svg viewBox="0 0 600 860" fill="none" aria-hidden="true">
            <circle data-p="halo" cx="300" cy="420" r="560" fill="url(#c-g-gold)" opacity=".4" />
            <path data-p="pour" d="M150 440L-20 -80H620L450 440Z" fill="url(#c-l-beam)" opacity="0" />
            <path d="M30 420H570V820H30Z" fill="#4e1b30" />
            <path data-p="flap" d="M30 422L286 176Q300 164 314 176L570 422Z" fill="#7a2c42" stroke="#ffc777" strokeWidth="4" />
          </svg>
          <div data-p="letter" className="c-letter">
            <VideoSlot video={videos.hero} label="Hero video" />
          </div>
          <svg viewBox="0 0 600 860" fill="none" aria-hidden="true" className="c-front">
            <path d="M30 420L150 560H450L570 420V812Q570 824 558 824H42Q30 824 30 812Z" fill="#8e3b4e" />
            <path d="M30 818L230 560H370L570 818Q566 824 558 824H42Q34 824 30 818Z" fill="#a84a59" />
            <path d="M30 420L150 560H450L570 420M34 818L230 560M566 818L370 560" stroke="#ffc777" strokeWidth="4" />
            <path d={arch(236, 720, 128, 660, 3, 0.5)} fill="#4e1b30" stroke="#ffc777" strokeWidth="4" />
            <circle cx="300" cy="672" r="60" fill="url(#c-g-gold)" />
            <path d="M300 704C284 694 284 672 295 656C298 666 305 662 302 642C318 658 318 692 300 704Z" fill="#ffe2a0" />
          </svg>
        </div>
      </Live>
    </section>
  );
}

/** The building itself: one wall from the rooftop to the garden. */
function Wall() {
  const window = (x: number, y: number, w: number, lit = 0) => (
    <g key={`${x}${y}`}>
      <path d={arch(x, y + w * 1.7, w, y + w * 0.7, 3)} fill="#170a20" stroke="#5b2a4c" strokeWidth="2" />
      <path data-win={y + w} data-lit={lit} d={arch(x, y + w * 1.7, w, y + w * 0.7, 3)} fill="#ffb84a" opacity={lit} />
    </g>
  );
  const band = (y: number, x1 = 0, x2 = 1000) => (
    <g key={y}>
      <path d={`M${x1} ${y}H${x2}V${y + 13}H${x1}Z`} fill="#5b2a4c" opacity=".55" />
      <path d={`M${x1} ${y + 13}H${x2}V${y + 22}H${x1}Z`} fill="#170a20" opacity=".5" />
    </g>
  );
  return (
    <svg className="c-wall" viewBox="0 0 1000 1760" fill="none" aria-hidden="true">
      {/* the city behind */}
      <path data-city="" d="M380 340V250L420 236V210L450 190L480 210V236H560V200L590 170L620 200V260H720V230L742 206L764 230V262H1000V380H380Z" fill="#5a2340" opacity=".75" />
      <path d={dome(16, 4, 44)} fill="#421b38" />
      <path d="M16 2H60V40H16Z" fill="#421b38" />
      <path d={dome(312, -22, 78)} fill="#421b38" />
      <path d="M310 -24H392V40H310Z" fill="#421b38" />
      <path d="M351 -108V-136" stroke="#c98a4a" strokeWidth="2.5" />
      <path d={merlons(0, 38, 400, 16, 22)} fill="#6a2c40" />
      <path d="M0 36H400V350H1000V1760H0Z" fill="url(#c-l-wall)" />
      <path d="M400 36V350" stroke="#170a20" strokeOpacity=".5" strokeWidth="6" />
      {band(52, 0, 400)}
      {window(338, -14, 26, 0.85)}
      {window(31, 9, 14, 0.7)}
      {band(388)}
      {band(1080, 560, 1000)}
      {band(1160, 0, 640)}
      {[884, 922, 960].map((x) => window(x, 416, 20, x === 922 ? 0.4 : 0))}
      {[588, 940].map((x) => window(x, 1108, 26, x === 588 ? 0.5 : 0))}
      {[500, 560, 620].map((x, i) => window(x, 1188, 32, i === 1 ? 0.35 : 0))}
      {[24, 954].map((x) => window(x, 1200, 22))}
      {[930].map((x) => window(x, 1560, 30, 0.3))}
      <path d="M560 420V1080M572 420V1080" stroke="#5b2a4c" strokeOpacity=".5" strokeWidth="3" />
      <path d="M0 1712H1000V1760H0Z" fill="#170a20" opacity=".6" />
    </svg>
  );
}

const Occ = ({ slug, name, children }: { slug: string; name: string; children: ReactNode }) => (
  <li className={`c-occ c-${slug}`}>
    <Live scene={`c-${slug}`} href={`/occasions/${slug}`}>
      {children}
      <Name line={line[slug]}>{name}</Name>
    </Live>
  </li>
);

/** A screen standing in the lake, framed like a palace window. */
function Template({ id, n }: { id: string; n: number }) {
  const t = byId[id];
  const [w, h] = t.ratio === "9:16" ? [360, 640] : [640, 360];
  const m = 20;
  const c = 34;
  const frame = `M${-m + c} ${-m}H${w + m - c}Q${w + m - c} ${-m + c * 0.4} ${w + m} ${-m + c}V${h + m - c}Q${w + m - c * 0.4} ${h + m - c} ${w + m - c} ${h + m}H${-m + c}Q${-m + c} ${h + m - c * 0.4} ${-m} ${h + m - c}V${-m + c}Q${-m + c * 0.4} ${-m + c} ${-m + c} ${-m}Z`;
  const crown = w === 360 ? `M${w * 0.1} ${-m - 6}C${w * 0.12} ${-86} ${w * 0.44} ${-70} ${w / 2} ${-150}C${w * 0.56} ${-70} ${w * 0.88} ${-86} ${w * 0.9} ${-m - 6}Z` : merlons(m, -m - 4, w - m * 2, 15, 30);
  return (
    <li className={`c-tpl c-tpl-${n}`}>
      <Live scene="c-template" href={`/templates/${id}`}>
        <span className="c-tpl-art">
          <svg viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
            <ellipse data-p="halo" cx={w / 2} cy={h / 2} rx={w * 0.98} ry={h * 0.92} fill="url(#c-g-gold)" />
            <path data-p="rays" d={`M${-m} ${h + m}L${-w * 0.42} ${h * 1.75}H${w * 1.42}L${w + m} ${h + m}Z`} fill="url(#c-l-spill)" opacity="0" style={{ opacity: 0 }} />
            <path d={crown} fill="#6a2c44" stroke="#c98a4a" strokeWidth="3" />
            <path d={frame} fill="#3d1b3c" stroke="#8a5a4a" strokeWidth="4" />
            <path data-p="run" pathLength={1} strokeDasharray="1 1" d={frame} stroke="#ffd58c" strokeWidth="6" />
          </svg>
          <VideoSlot video={t} label="Template video" />
        </span>
        <span data-p="water" className="c-water" />
        <span className="c-tpl-name">
          <span className="display">{t.title}</span>
          <span>{t.occasion}. Placeholder name</span>
        </span>
      </Live>
    </li>
  );
}

const far = [
  [45, 12, 2.6],
  [38, 5, 1.8],
  [40, 34, 2.2],
  [52, 62, 2],
  [73, 78, 1.6],
  [95, 72, 2.6],
  [58, 28, 1.7],
  [77, 6, 1.6],
] as const;
/** Lanterns with no names on them, and the same ones again in the water. */
const Far = ({ className }: { className: string }) =>
  far.map(([x, y, w]) => (
    <span key={x} className={className} style={{ "--lx": x, "--ly": y, "--lw": w } as CSSProperties}>
      <Lantern wet={className === "c-dip"} />
    </span>
  ));

export function WorldC() {
  return (
    <Story world="c">
      <Lights />
      <Header />
      <Hero />
      <section className="c-palace">
        <Wall />
        <div className="c-rope" aria-hidden="true">
          <i />
          <div className="c-guide">
            <svg viewBox="-60 -80 120 160">
              <use href="#c-lantern" x="-60" y="-80" width="120" height="160" />
            </svg>
          </div>
        </div>
        <h2 className="display c-ask">
          What are you celebrating?
        </h2>
        <p className="c-hint">Six celebrations live in this palace. Light a room.</p>
        <ul>
          <Occ slug="parties" name="Parties">
            <Parties />
          </Occ>
          <Occ slug="weddings" name="Weddings">
            <Weddings />
          </Occ>
          <Occ slug="engagements" name="Engagements">
            <Engagements />
          </Occ>
          <Occ slug="birthdays" name="Birthdays">
            <Birthdays />
          </Occ>
          <Occ slug="housewarmings" name="Housewarmings">
            <Housewarmings />
          </Occ>
          <Occ slug="anniversaries" name="Anniversaries">
            <Anniversaries />
          </Occ>
        </ul>
      </section>
      <section className="c-hall">
        <div className="c-stage">
          <canvas aria-hidden="true" />
          <h2 className="display c-way">
            The films <span>are this way</span>
          </h2>
        </div>
      </section>
      <section className="c-lake">
        {[0, 1].map((k) => (
          <svg key={k} className="c-ripples" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {Array.from({ length: 13 }, (_, j) => {
              const i = j * 2 + k;
              const y = 14 + i * i * 1.45;
              const x = (i * 283) % 760;
              return <path key={i} d={`M${x} ${f1(y)}h${120 + ((i * 97) % 220)}M${(x + 520) % 900} ${f1(y + 6)}h${60 + ((i * 53) % 130)}`} stroke="#ffb98a" strokeOpacity={f1(0.34 - i * 0.008)} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />;
            })}
          </svg>
        ))}
        <h2 className="display">
          Featured templates
        </h2>
        <a href="/templates" className="c-link c-all">
          View all templates
        </a>
        <ul>
          <Template id="template-3" n={1} />
          <Template id="template-5" n={2} />
          <Template id="template-1" n={3} />
        </ul>
      </section>
      <section className="c-sky">
        <svg className="c-stars" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <Stars n={150} w={1440} h={1300} seed={9} />
        </svg>
        <Far className="c-far" />
        <div className="c-shore" aria-hidden="true">
          <svg viewBox="-700 -120 1400 120" fill="none">
            <path d={shore} fill="#2a1238" />
            <path d="M-262 -42h5v9h-5ZM-242 -40h5v9h-5ZM-128 -38h5v9h-5ZM-316 -36h5v9h-5Z" fill="#ffc777" />
          </svg>
          <svg className="c-glints" viewBox="0 0 1000 100" preserveAspectRatio="none">
            <path d={Array.from({ length: 22 }, (_, i) => `M${(i * 337) % 940} ${f1(4 + (i / 22) ** 1.4 * 88)}h${40 + ((i * 71) % 110)}`).join("")} stroke="#ffb98a" strokeOpacity=".22" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <Far className="c-dip" />
        </div>
        <h2 className="display">
          Send up a light
        </h2>
        <Release />
      </section>
    </Story>
  );
}
