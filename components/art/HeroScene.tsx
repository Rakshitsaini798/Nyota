import type { CSSProperties, ReactNode } from "react";
import { Garland, Jasmine, Leaf, Lotus, Marigold, Peony, scallopPath, Strand } from "./parts";

const line = { stroke: "var(--line)", strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** One stem or cluster that unfolds out of the envelope. */
function Bloom({ children, from, at, outer = false }: { children: ReactNode; from: string; at: number; outer?: boolean }) {
  return (
    <g className={outer ? "bloom hero-outer" : "bloom"} style={{ transformOrigin: from, "--at": `${at}ms` } as CSSProperties}>
      {children}
    </g>
  );
}

function Side({ flip = false }: { flip?: boolean }) {
  const main = flip ? "var(--a1)" : "var(--a3)";
  return (
    <g transform={flip ? "translate(720 0) scale(-1 1)" : undefined}>
      <Bloom outer from="170px 640px" at={260}>
        <g {...line} stroke="var(--stem)" fill="none">
          <path d="M168 640C140 520 70 440 78 262" />
          <path d="M86 372C70 350 46 340 28 306" />
          <path d="M79 318C92 296 110 286 118 262" />
        </g>
        <Leaf x={99} y={438} l={46} turn={-58} />
        <Leaf x={86} y={384} l={42} turn={42} />
        <g {...line} fill="var(--paper)">
          <circle cx="78" cy="252" r="9" />
          <circle cx="24" cy="298" r="8" />
          <circle cx="121" cy="254" r="8" />
        </g>
      </Bloom>
      <Bloom outer from="170px 640px" at={320}>
        <path d="M168 640C110 590 60 560 44 500" {...line} stroke="var(--stem)" />
        <Leaf x={62} y={548} l={54} turn={-92} />
        <Leaf x={92} y={582} l={44} turn={-118} />
        {flip ? (
          <Marigold x={46} y={482} r={40} fill="var(--a3)" heart="var(--a4)" />
        ) : (
          <Peony x={46} y={482} r={42} />
        )}
      </Bloom>
      <Bloom from="170px 640px" at={390}>
        <path d="M172 640C166 560 156 500 142 440" {...line} stroke="var(--stem)" />
        <Leaf x={152} y={476} l={48} turn={-24} />
        <Leaf x={156} y={496} l={44} turn={40} />
        <Jasmine x={140} y={410} r={27} turn={flip ? 20 : 0} />
      </Bloom>
      <Bloom from="150px 640px" at={450}>
        <Leaf x={84} y={600} l={58} turn={-74} />
        <Leaf x={150} y={560} l={56} turn={18} />
        {flip ? (
          <Peony x={124} y={556} r={54} turn={10} fill={main} />
        ) : (
          <Marigold x={122} y={556} r={52} fill={main} />
        )}
      </Bloom>
    </g>
  );
}

const flap = "M96 594L344 312C352 302 368 302 376 312L624 594Z";
const card = "M190 760V178C190 140 214 126 238 128C240 102 288 108 308 94C330 80 350 72 360 48C370 72 390 80 412 94C432 108 480 102 482 128C506 126 530 140 530 178V760Z";

/** Everything behind the video: garlands, the open flap, the flowers and the card. */
export function HeroBack() {
  return (
    <svg viewBox="0 0 720 880" fill="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
      <g className="hero-garland" style={{ transformOrigin: "360px 20px" }}>
        <path className="hero-cord" d="M34 40V-400M686 40V-400" stroke="var(--stem)" strokeWidth="1.4" />
        <Garland a={[352, 34]} c={[190, 150]} b={[34, 38]} r={13} count={16} />
        <Garland a={[368, 34]} c={[530, 150]} b={[686, 38]} r={13} count={16} />
        <Strand x={34} y={44} count={6} r={13} />
        <Strand x={686} y={44} count={6} r={13} />
      </g>
      <g {...line}>
        <path d="M90 594H630V800H90Z" fill="var(--env-in)" />
        <path d={flap} fill="var(--env-in)" className="flap" style={{ transformOrigin: "360px 594px" }} />
      </g>
      <Side />
      <Side flip />
      <g {...line}>
        <path d={card} fill="var(--card)" />
      </g>
      <Lotus x={360} y={140} r={34} />
      <g {...line} stroke="var(--line)" strokeWidth={1.3}>
        <path d="M318 144H262M402 144H458" />
        <circle cx="256" cy="144" r="4" />
        <circle cx="464" cy="144" r="4" />
      </g>
    </svg>
  );
}

/** The envelope's pocket. It starts exactly where the video ends. */
export function HeroFront() {
  return (
    <svg viewBox="0 0 720 880" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <g {...line}>
        <path d="M90 594L206 714H514L630 594V822a16 16 0 0 1 -16 16H106a16 16 0 0 1 -16 -16Z" fill="var(--env)" />
        <path d="M95 833L276 714M625 833L444 714" />
      </g>
      <g transform="translate(360 772)" {...line}>
        <path d={scallopPath(33, 14)} fill="var(--seal)" />
        <circle r="24" stroke="var(--seal-line)" strokeWidth="1.3" />
        <g transform="translate(0 13)" stroke="var(--seal-line)" strokeWidth="1.4">
          {[-52, 0, 52].map((d) => (
            <path key={d} d="M0 0C-9 -9 -7 -20 0 -27C7 -20 9 -9 0 0Z" transform={`rotate(${d})`} />
          ))}
        </g>
      </g>
      <Bloom from="110px 660px" at={520}>
        <Leaf x={92} y={672} l={48} turn={-104} />
        <Leaf x={120} y={690} l={42} turn={158} />
        <Peony x={96} y={648} r={34} turn={14} />
        <Jasmine x={138} y={682} r={19} />
      </Bloom>
      <Bloom from="610px 660px" at={560}>
        <Leaf x={628} y={672} l={48} turn={104} />
        <Leaf x={600} y={690} l={42} turn={-158} />
        <Marigold x={626} y={648} r={33} />
        <Jasmine x={584} y={682} r={19} turn={30} />
      </Bloom>
    </svg>
  );
}
