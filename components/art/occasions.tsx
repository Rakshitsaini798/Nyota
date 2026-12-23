import type { ReactNode } from "react";
import { along, Art, Diya, Feather, Flame, Garland, Jasmine, Leaf, Marigold, Peony, scallopPath, Strand } from "./parts";

const line = { stroke: "var(--line)", strokeWidth: 1.7, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Small extra detail that appears when its card is hovered. */
const Peek = ({ children }: { children: ReactNode }) => <g className="peek">{children}</g>;

/** Weddings: a mandap with marigold garlands. */
export function Mandap({ className }: { className?: string }) {
  const cusps = "M104 158H296V232C296 214 284 206 270 208C270 192 254 184 240 188C234 174 214 166 200 156C186 166 166 174 160 188C146 184 130 192 130 208C116 206 104 214 104 232Z";
  return (
    <Art className={className}>
      <g {...line}>
        <path d="M58 366H342V384H58Z" fill="var(--a2)" />
        <path d="M80 350H320V366H80Z" fill="var(--paper)" />
        {/* canopy */}
        <path d="M112 126C112 92 146 92 168 76C184 64 194 52 200 34C206 52 216 64 232 76C254 92 288 92 288 126Z" fill="var(--a1)" />
        <path d="M152 126C152 108 176 100 200 72C224 100 248 108 248 126" />
        <circle cx="200" cy="27" r="7" fill="var(--a3)" />
        <path d="M66 126H334V142H66Z" fill="var(--a3)" />
        <path d="M76 142H324V158H76Z" fill="var(--a2)" />
        <path d={cusps} fill="var(--a1)" />
        {/* pillars */}
        {[88, 296].map((x) => (
          <g key={x}>
            <path d={`M${x} 158H${x + 16}V340H${x}Z`} fill="var(--paper)" />
            <path d={`M${x - 5} 158H${x + 21}V170H${x - 5}ZM${x - 5} 338H${x + 21}V350H${x - 5}Z`} fill="var(--a3)" />
            <path d={`M${x} 236H${x + 16}M${x} 246H${x + 16}M${x} 292H${x + 16}M${x} 302H${x + 16}`} />
          </g>
        ))}
        {/* fire */}
        <path d="M168 350L176 326H224L232 350Z" fill="var(--a1)" />
        <path d="M172 338H228" />
      </g>
      <Flame x={200} y={326} h={58} />
      <Flame x={184} y={326} h={30} />
      <Flame x={216} y={326} h={30} />
      <Garland a={[70, 150]} c={[128, 226]} b={[200, 158]} r={9} count={11} />
      <Garland a={[200, 158]} c={[272, 226]} b={[330, 150]} r={9} count={11} />
      <Strand x={66} y={146} count={8} r={9} />
      <Strand x={334} y={146} count={8} r={9} />
      <Peek>
        <Marigold x={136} y={340} r={13} />
        <Marigold x={264} y={340} r={13} />
        <Jasmine x={116} y={343} r={10} />
        <Jasmine x={284} y={343} r={10} />
      </Peek>
    </Art>
  );
}

/** Engagements: two rings held in peacock feathers. */
export function Rings({ className }: { className?: string }) {
  const ring = (cx: number) => (
    <g {...line}>
      <path
        fillRule="evenodd"
        fill="var(--a3)"
        d={`M${cx - 66} 268a66 66 0 1 0 132 0a66 66 0 1 0 -132 0ZM${cx - 52} 268a52 52 0 1 1 104 0a52 52 0 1 1 -104 0Z`}
      />
    </g>
  );
  return (
    <Art className={className}>
      <Feather base={[196, 388]} c={[90, 330]} tip={[52, 196]} />
      <Feather base={[204, 388]} c={[310, 330]} tip={[348, 196]} />
      <Feather base={[198, 388]} c={[136, 220]} tip={[118, 92]} size={1.08} />
      <Feather base={[202, 388]} c={[264, 220]} tip={[282, 92]} size={1.08} />
      <Peek>
        <Feather base={[200, 388]} c={[202, 200]} tip={[200, 62]} size={1.12} />
      </Peek>
      {ring(158)}
      {ring(242)}
      {/* the first ring passes over the second at the lower crossing */}
      <g {...line}>
        <path d="M216.4 299.3A66 66 0 0 1 193.2 323.8L185.7 312A52 52 0 0 0 204 292.7Z" fill="var(--a3)" stroke="none" />
        <path d="M218 295.5A66 66 0 0 1 190 325.7M205.8 288.5A52 52 0 0 1 183 313.6" />
        {/* stone */}
        <path d="M224 184L233 170H251L260 184L242 206Z" fill="var(--paper)" />
        <path d="M224 184H260M236 184L242 206L248 184L242 170Z" />
      </g>
      <Marigold x={182} y={376} r={17} />
      <Marigold x={220} y={378} r={15} turn={12} />
      <Leaf x={164} y={382} l={34} turn={-74} />
      <Leaf x={238} y={382} l={34} turn={74} />
    </Art>
  );
}

const drip = (x: number, y: number, w: number, n: number, d: number) => {
  const s = w / n;
  return `M${x} ${y}H${x + w}V${y + d}${Array.from({ length: n }, () => `a${s / 2} ${s / 2} 0 0 1 ${-s} 0`).join("")}Z`;
};

/** Birthdays: a tiered cake with candles and ribbons. */
export function Cake({ className }: { className?: string }) {
  const tiers = [
    [96, 268, 208, 80],
    [126, 200, 148, 68],
    [156, 146, 88, 54],
  ];
  return (
    <Art className={className}>
      <g {...line} fill="none" stroke="var(--a1)" strokeWidth="7">
        <path d="M58 96C92 112 32 140 62 164C92 188 30 212 56 240" />
        <path d="M342 96C308 112 368 140 338 164C308 188 370 212 344 240" />
      </g>
      <g {...line}>
        <path d="M176 366H224L238 388H162Z" fill="var(--a2)" />
        <ellipse cx="200" cy="354" rx="134" ry="13" fill="var(--paper)" />
        <path d="M96 268H304V340a10 10 0 0 1 -10 10H106a10 10 0 0 1 -10 -10Z" fill="var(--a1)" />
        <path d="M126 200H274V268H126Z" fill="var(--paper)" />
        <path d="M156 146H244V200H156Z" fill="var(--a1)" />
        <path d={drip(96, 268, 208, 8, 12)} fill="var(--a2)" />
        <path d={drip(126, 200, 148, 7, 10)} fill="var(--a3)" />
        <path d={drip(156, 146, 88, 5, 9)} fill="var(--a2)" />
        <path d="M96 314H304V328H96Z" fill="var(--a3)" />
        {/* bow */}
        <path d="M200 321C178 298 152 302 154 321C152 340 178 344 200 321ZM200 321C222 298 248 302 246 321C248 340 222 344 200 321Z" fill="var(--a3)" />
        <path d="M196 326L182 350M204 326L218 350" />
        <circle cx="200" cy="321" r="8" fill="var(--a4)" />
        {[176, 200, 224].map((x) => (
          <g key={x}>
            <path d={`M${x - 5} 114H${x + 5}V146H${x - 5}Z`} fill="var(--paper)" />
            <path d={`M${x - 5} 130L${x + 5} 122M${x - 5} 140L${x + 5} 132`} />
          </g>
        ))}
      </g>
      {[176, 200, 224].map((x) => (
        <Flame key={x} x={x} y={111} h={28} />
      ))}
      {tiers.slice(1, 2).map(([x, y, w]) =>
        [0.16, 0.39, 0.61, 0.84].map((t) => <Jasmine key={t} x={x + w * t} y={y + 45} r={11} fill="var(--a4)" />),
      )}
      <Peek>
        <path d={scallopPath(9, 6)} transform="translate(110 84)" {...line} fill="var(--a3)" />
        <path d={scallopPath(7, 6)} transform="translate(288 66)" {...line} fill="var(--a2)" />
        <path d={scallopPath(6, 6)} transform="translate(134 48)" {...line} fill="var(--a2)" />
        <path d={scallopPath(9, 6)} transform="translate(262 108)" {...line} fill="var(--a3)" />
      </Peek>
    </Art>
  );
}

/** Parties: string lights over a burst of confetti. */
export function Lights({ className }: { className?: string }) {
  const bulbs = [
    along([-10, 26], [120, 150], [410, 20], 10).slice(1, 9),
    along([-10, 120], [270, 210], [410, 92], 9).slice(1, 8),
  ];
  const fills = ["var(--a3)", "var(--a2)", "var(--a1)"];
  const bits: [number, number, number, number, number][] = [
    // x, y, turn, shape, colour
    [196, 262, 20, 0, 0], [232, 238, -30, 1, 1], [262, 274, 12, 2, 2], [300, 236, 40, 0, 1],
    [226, 306, 60, 2, 0], [292, 300, -20, 1, 0], [338, 276, 15, 1, 2], [206, 340, -8, 1, 2],
    [330, 330, 35, 0, 0], [268, 342, 10, 2, 1], [366, 238, -25, 2, 0], [140, 246, -40, 2, 1],
  ];
  return (
    <Art className={className}>
      <g {...line} stroke="var(--stem)">
        <path d="M-10 26Q120 150 410 20M-10 120Q270 210 410 92" />
      </g>
      {bulbs.flat().map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} {...line}>
          <path d="M-5 2H5V11H-5Z" fill="var(--paper)" />
          <path d="M-5 11C-16 18 -15 38 0 42C15 38 16 18 5 11Z" fill={fills[i % 3]} />
          <path d="M-5 24C-6 29 -4 33 0 35" />
        </g>
      ))}
      {bits.map(([x, y, t, s, c], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${t})`} {...line} strokeWidth={1.4}>
          {s === 0 && <circle r="8" fill={fills[c]} />}
          {s === 1 && <path d="M-9 -5H9V5H-9Z" fill={fills[c]} />}
          {s === 2 && <path d="M0 -9L9 7H-9Z" fill={fills[c]} />}
        </g>
      ))}
      {/* popper */}
      <g transform="translate(70 384) rotate(42)" {...line}>
        <path d="M0 0L-40 -122H40Z" fill="var(--a1)" />
        <path d="M-13.1 -40H13.1L21 -64H-21ZM-28.9 -88H28.9L36.7 -112H-36.7Z" fill="var(--a3)" />
        <ellipse cy="-122" rx="40" ry="12" fill="var(--a2)" />
      </g>
      <Peek>
        <path d="M176 284C200 262 186 232 214 212" {...line} stroke="var(--a3)" strokeWidth="5" />
        <path d="M192 318C238 330 256 290 306 356" {...line} stroke="var(--a3)" strokeWidth="5" />
      </Peek>
    </Art>
  );
}

/** Housewarmings: a doorway with a toran and lit diyas. */
export function Doorway({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <g {...line}>
        <path d="M44 372H356V390H44Z" fill="var(--a2)" />
        <path d="M78 354H322V372H78Z" fill="var(--paper)" />
        <path d="M104 354V92H296V354Z" fill="var(--a2)" />
        <path d="M92 74H308V92H92Z" fill="var(--a1)" />
        <path d="M148 74C148 48 172 44 200 26C228 44 252 48 252 74Z" fill="var(--a1)" />
        <path d={scallopPath(11, 8)} transform="translate(200 58)" fill="var(--a3)" />
        {/* open doorway */}
        <path d="M126 354V116H274V354Z" fill="var(--glow)" />
        {/* two leaves standing open */}
        <path d="M126 116L160 130V354H126Z" fill="var(--a1)" />
        <path d="M274 116L240 130V354H274Z" fill="var(--a1)" />
        <path d="M133 146L153 152V226L133 224ZM133 246L153 246V330H133Z" />
        <path d="M267 146L247 152V226L267 224ZM267 246L247 246V330H267Z" />
        <circle cx="154" cy="238" r="3.5" fill="var(--a3)" />
        <circle cx="246" cy="238" r="3.5" fill="var(--a3)" />
      </g>
      {/* toran */}
      <path d="M96 100H304" stroke="var(--line)" strokeWidth="1.7" />
      {Array.from({ length: 9 }, (_, i) => (
        <Leaf key={i} x={104 + i * 24} y={102} l={34} turn={180} w={0.32} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <Marigold key={i} x={92 + i * 24} y={102} r={9.5} turn={i * 14} />
      ))}
      <Strand x={92} y={108} count={6} r={8.5} />
      <Strand x={308} y={108} count={6} r={8.5} />
      <Diya x={60} y={355} w={42} />
      <Diya x={340} y={355} w={42} />
      <Peek>
        <Diya x={200} y={340} w={34} />
      </Peek>
    </Art>
  );
}

/** Anniversaries: two flowering stems grown around each other. */
export function Stems({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <g {...line} stroke="var(--stem)" strokeWidth="2.2">
        <path d="M168 396C104 324 292 292 214 206S108 136 128 96" />
        <path d="M232 396C296 324 108 292 186 206S292 136 272 96" />
        <path d="M154 366C112 352 90 326 82 292M246 366C288 352 310 326 318 292" />
        <path d="M173 165C130 182 90 174 62 146M227 165C270 182 310 174 338 146" />
      </g>
      <Leaf x={236} y={264} l={48} turn={62} />
      <Leaf x={164} y={264} l={48} turn={-62} />
      <Leaf x={232} y={330} l={42} turn={104} />
      <Leaf x={168} y={330} l={42} turn={-104} />
      <Leaf x={112} y={174} l={38} turn={-150} />
      <Leaf x={288} y={174} l={38} turn={150} />
      <Leaf x={176} y={190} l={40} turn={-28} />
      <Leaf x={224} y={190} l={40} turn={28} />
      <Leaf x={98} y={334} l={34} turn={-84} />
      <Leaf x={302} y={334} l={34} turn={84} />
      <Peony x={126} y={86} r={52} turn={8} fill="var(--a3)" inner="var(--a4)" />
      <Peony x={274} y={86} r={52} turn={-8} fill="var(--a2)" inner="var(--paper)" />
      <Jasmine x={58} y={142} r={19} />
      <Jasmine x={342} y={142} r={19} turn={30} />
      <Jasmine x={82} y={284} r={17} turn={14} />
      <Jasmine x={318} y={284} r={17} turn={40} />
      <Peek>
        <Marigold x={200} y={238} r={20} fill="var(--a3)" />
        <Jasmine x={200} y={136} r={18} />
      </Peek>
    </Art>
  );
}
