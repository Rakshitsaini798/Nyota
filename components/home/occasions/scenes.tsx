/**
 * Six scenes, one for each leaf of the folding invitation.
 *
 * Every scene is 720 wide and 500 tall. The middle 140 shows when a leaf is
 * folded and most of the width when it is open, so the subject stands in the
 * middle and is never wider than a folded leaf. The floor has the leaf's own
 * colour and carries on below the picture, behind the name.
 *
 * The one part that moves has a class starting with "do-", and side pieces that a narrow leaf
 * would cut through are marked "far": see occasions.css.
 */
import { Bride, c, f1, foil, Groom, hang, Marigolds } from "../../art";
import { Bloom, Both, Diya, Drop, Flame, Fringe, Ground, Leaf, line, thin } from "./parts";

const wineDeep = "#7a2f41";
const red = "#b3304f";

const Pot = () => (
  <g>
    {[
      [-15, -58],
      [0, -66],
      [15, -58],
      [-8, -50],
      [9, -50],
    ].map(([x, y], i) => (
      <Marigolds key={i} r={9} at={[[x, y]]} />
    ))}
    <path d="M-13 -46H13L10 -38C24 -32 26 -12 12 0H-12C-26 -12 -24 -32 -10 -38Z" fill={c.gold} {...line} />
    <path d="M-20 -22Q0 -13 20 -22" stroke={c.wine} strokeWidth="2.4" />
  </g>
);

/* The couple under a mandap */
export const Weddings = () => (
  <>
    <Ground fill={c.blush} />
    <Both>
      <path d="M-300 0H100V452H-300Z" fill={c.soft} {...line} />
      <path
        d="M74 20C80 160 70 300 78 452M44 20C52 160 40 300 48 452M14 20C20 160 10 300 18 452M-18 20C-10 160 -24 300 -14 452M-52 20C-44 160 -58 300 -48 452M-88 20C-80 160 -94 300 -84 452M-126 20C-118 160 -132 300 -122 452"
        {...thin}
        opacity=".55"
      />
      {[
        [74, 7],
        [22, 12],
        [-30, 8],
        [-82, 13],
        [-134, 7],
      ].map(([x, n]) => (
        <Drop key={x} x={x} y={20} n={n} r={6} />
      ))}
    </Both>
    <path d={`M170 452V236A190 190 0 0 1 550 236V452Z`} fill={c.rose} {...line} />
    <path d="M180 452V236A180 180 0 0 1 540 236V452" stroke={c.wine} strokeWidth="1.2" />
    <path d={`${foil(208, 84, 304, 368, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="5" />
    <Both>
      {[300, 356, 412].map((y) => (
        <path key={y} d={`M192 ${y - 15}q7 9 0 19q-7 -10 0 -19ZM192 ${y + 4}v11`} fill={c.deep} {...thin} />
      ))}
      <path d="M102 20H130V452H102Z" fill={c.deep} {...line} />
      {[92, 164, 236, 308, 380].map((y) => (
        <path key={y} d={`M116 ${y - 13}L124 ${y}L116 ${y + 13}L108 ${y}Z`} fill={c.gold} />
      ))}
      <path d="M96 432H136V452H96ZM96 30H136V44H96Z" fill={c.gold} {...line} />
    </Both>
    <Ground y={452} fill={c.wine} edge />
    <path d="M146 440H574V456H146Z" fill={c.gold} {...line} />
    <path d="M122 456H598V478H122Z" fill={c.deep} {...line} />
    <path d="M122 467H598" stroke={c.gold} strokeWidth="2" strokeDasharray="1 11" strokeLinecap="round" />
    <Both>
      <g transform="translate(186 440)">
        <Pot />
      </g>
    </Both>
    <g transform="translate(238 111) scale(.66)">
      <Bride />
      <g transform="translate(170 0)">
        <Groom />
      </g>
    </g>
    <g className="do-settle">
      <Marigolds r={7.4} at={hang(116, 40, 360, 44, 36, 21)} />
      <Marigolds r={7.4} at={hang(360, 44, 604, 40, 36, 21).slice(1)} />
      <Both>
        <Drop x={116} y={50} n={5} r={7.4} />
      </Both>
      <Leaf x={360} y={50} l={26} a={-62} />
      <Leaf x={360} y={50} l={26} a={62} />
      <Bloom x={360} y={48} r={19} fill={c.deep} />
    </g>
    <Fringe x={-300} y={-20} w={1320} h={44} n={33} d={13} fill={c.wine} />
  </>
);

/* A ring box on a tray */
export const Engagements = () => (
  <>
    <Ground fill={c.rose} />
    <path d={`${foil(180, 26, 360, 390, 9)}Z`} fill={c.deep} {...line} />
    <path d={`${foil(194, 42, 332, 374, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="5" />
    {(
      [
        [248, 96, 3],
        [304, 58, 6],
        [360, 46, 8],
        [416, 58, 6],
        [472, 96, 3],
      ] as const
    ).map(([x, y, n]) => (
      <Drop key={x} x={x} y={y} n={n} r={6} />
    ))}
    <Both>
      <g className="far">
        <path d="M118 306C104 270 96 250 80 236M124 306C124 268 126 244 124 212M130 306C142 276 152 262 168 250" {...line} />
        <Leaf x={106} y={276} l={26} a={-70} />
        <Leaf x={124} y={262} l={24} a={52} />
        <Leaf x={146} y={272} l={24} a={96} />
        <Bloom x={78} y={232} r={24} fill={c.deep} />
        <Bloom x={170} y={246} r={23} fill={c.paper} inner={c.rose} turn={20} />
        <Bloom x={124} y={204} r={29} fill={c.soft} inner={c.deep} turn={10} />
        <path d="M106 300H142L138 316C158 336 156 384 134 404H114C92 384 90 336 110 316Z" fill={c.wine} {...line} />
        <path d="M97 346Q124 358 151 346M99 366Q124 378 149 366" stroke={c.gold} strokeWidth="2.6" />
      </g>
    </Both>
    <Ground y={404} fill={c.soft} edge />
    <Fringe x={-300} y={404} w={1320} h={20} n={44} d={9} fill={c.paper} />
    <Both>
      <Leaf x={262} y={384} l={34} a={-64} />
      <Leaf x={276} y={372} l={34} a={-24} />
      <Bloom x={282} y={362} r={22} fill={c.soft} inner={c.deep} turn={14} />
      <Bloom x={254} y={376} r={18} fill={c.deep} />
    </Both>
    {/* The box */}
    <path d="M296 334V214Q296 192 318 192H402Q424 192 424 214V334Z" fill={c.wine} {...line} />
    <path d="M305 334V216Q305 201 320 201H400Q415 201 415 216V334Z" fill={wineDeep} stroke={c.gold} strokeWidth="1.8" />
    <circle cx="360" cy="285" r="32" stroke={c.line} strokeWidth="11.4" />
    <circle cx="360" cy="285" r="32" stroke={c.gold} strokeWidth="8.2" />
    <path d="M336 272A27 27 0 0 1 350 260" stroke={c.butter} strokeWidth="2.4" strokeLinecap="round" />
    <path d="M345 246L352 256H368L375 246Z" fill={c.gold} {...thin} />
    <path d="M338 232L348 219H372L382 232L360 256Z" fill={c.paper} {...line} strokeWidth="1.5" />
    <path d="M338 232H382M348 219L353 232L360 256L367 232L372 219M353 232L360 219L367 232" {...thin} strokeWidth="0.9" />
    <path d="M300 336C300 312 322 310 340 314Q360 306 380 314C398 310 420 312 420 336Z" fill={c.soft} {...line} />
    <path d="M318 322Q338 318 346 328M402 322Q382 318 374 328" {...thin} opacity=".5" />
    <path d="M292 334H428V390H292Z" fill={c.wine} {...line} />
    <path d="M300 342H420V382H300Z" stroke={c.gold} strokeWidth="1.8" />
    <path d="M360 350Q367 362 360 374Q353 362 360 350Z" fill={c.gold} />
    <g className="do-glint">
      <path d="M392 204Q394 216 406 218Q394 220 392 232Q390 220 378 218Q390 216 392 204Z" fill={c.paper} />
      <path d="M330 206Q331 212 337 213Q331 214 330 220Q329 214 323 213Q329 212 330 206Z" fill={c.butter} />
    </g>
    <path d="M228 386H492Q488 408 462 408H258Q232 408 228 386Z" fill={c.gold} {...line} />
    <path d="M242 394H478" stroke={c.butter} strokeWidth="2.4" strokeLinecap="round" />
  </>
);

/* Pennants along a curve */
function Bunting({ x1, y1, x2, y2, sag, n, from = 0 }: { x1: number; y1: number; x2: number; y2: number; sag: number; n: number; from?: number }) {
  const at = hang(x1, y1, x2, y2, sag, n + 1);
  const fills = [c.paper, c.gold, c.soft, c.wine];
  return (
    <>
      {at.slice(0, -1).map(([x, y], i) => {
        const [nx, ny] = at[i + 1];
        const [a, b] = [x + (nx - x) * 0.1, y + (ny - y) * 0.1];
        const [d, e] = [x + (nx - x) * 0.9, y + (ny - y) * 0.9];
        const [mx, my] = [(x + nx) / 2 - (ny - y) * 1.15, (y + ny) / 2 + (nx - x) * 1.15];
        return <path key={i} d={`M${f1(a)} ${f1(b)}L${f1(d)} ${f1(e)}L${f1(mx)} ${f1(my)}Z`} fill={fills[(i + from) % 4]} {...line} strokeWidth="1.4" />;
      })}
      <path d={`M${at.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}`} {...line} />
    </>
  );
}

const Balloon = ({ x, y, fill, to }: { x: number; y: number; fill: string; to: [number, number] }) => (
  <>
    <path d={`M${x} ${y + 42}Q${x + 8} ${(y + to[1]) / 2 + 20} ${to[0]} ${to[1]}`} {...thin} />
    <path d={`M${x} ${y + 36}l-5 8h10Z`} fill={fill} {...thin} />
    <path d={`M${x} ${y - 38}C${x + 40} ${y - 38} ${x + 36} ${y + 14} ${x} ${y + 37}C${x - 36} ${y + 14} ${x - 40} ${y - 38} ${x} ${y - 38}Z`} fill={fill} {...line} />
    <path d={`M${x - 17} ${y - 8}Q${x - 17} ${y - 24} ${x - 5} ${y - 27}`} stroke={c.paper} strokeWidth="3" strokeLinecap="round" opacity=".8" />
  </>
);

/* A tier of cake with icing running down it */
function Tier({ x, y, w, h, fill, icing, drips }: { x: number; y: number; w: number; h: number; fill: string; icing: string; drips: number[] }) {
  const s = w / drips.length;
  const run = drips.map((d) => `V${y + d}a${f1(s / 4)} ${f1(s / 4)} 0 0 1 ${f1(-s / 2)} 0V${y + 13}a${f1(s / 4)} ${f1(s / 4)} 0 0 0 ${f1(-s / 2)} 0`).join("");
  return (
    <>
      <path d={`M${x} ${y}H${x + w}V${y + h}H${x}Z`} fill={fill} {...line} />
      <path d={`M${x} ${y + 13}V${y}H${x + w}${run}Z`} fill={icing} {...line} strokeWidth="1.4" />
      <path d={`M${x + 5} ${y + h - 5}H${x + w - 3}`} stroke={c.gold} strokeWidth="5" strokeDasharray="0.1 8" strokeLinecap="round" />
    </>
  );
}

const Gift = ({ x, y, w, h, fill, ribbon }: { x: number; y: number; w: number; h: number; fill: string; ribbon: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 + 3} ${-h}H${w / 2 - 3}V0H${-w / 2 + 3}Z`} fill={fill} {...line} />
    <path d={`M${-w / 2 - 2} ${-h}H${w / 2 + 2}V${-h + 13}H${-w / 2 - 2}Z`} fill={fill} {...line} />
    <path d={`M-6 ${-h}H6V0H-6Z`} fill={ribbon} {...thin} />
    <path
      d={`M0 ${-h}C-8 ${-h - 20} -28 ${-h - 18} -24 ${-h - 5}C-20 ${-h + 2} -8 ${-h + 1} 0 ${-h}C8 ${-h - 20} 28 ${-h - 18} 24 ${-h - 5}C20 ${-h + 2} 8 ${-h + 1} 0 ${-h}Z`}
      fill={ribbon}
      {...line}
      strokeWidth="1.4"
    />
  </g>
);

/* A tall cake on a dressed table */
export const Birthdays = () => (
  <>
    <Ground fill={c.deep} />
    <circle cx="360" cy="250" r="184" fill={c.rose} />
    <Bunting x1={-90} y1={8} x2={190} y2={8} sag={34} n={8} from={1} />
    <Bunting x1={530} y1={8} x2={810} y2={8} sag={34} n={8} />
    <Bunting x1={190} y1={8} x2={530} y2={8} sag={44} n={9} from={2} />
    <g className="far">
      <Balloon x={108} y={170} fill={c.soft} to={[138, 404]} />
      <Balloon x={176} y={206} fill={c.gold} to={[142, 404]} />
      <Balloon x={614} y={180} fill={c.paper} to={[590, 404]} />
    </g>
    <Ground y={404} fill={c.paper} edge />
    <Fringe x={-300} y={404} w={1320} h={16} n={44} d={9} fill={c.soft} />
    <Gift x={212} y={408} w={74} h={58} fill={c.wine} ribbon={c.gold} />
    <Gift x={538} y={408} w={88} h={76} fill={c.soft} ribbon={c.wine} />
    <Gift x={470} y={408} w={46} h={36} fill={c.gold} ribbon={c.deep} />
    {/* The stand */}
    <path d="M346 372H374L382 402H338Z" fill={c.gold} {...line} />
    <path d="M318 400H402V410H318Z" fill={c.gold} {...line} />
    <path d="M286 362H434Q431 376 414 376H306Q289 376 286 362Z" fill={c.gold} {...line} />
    <Tier x={294} y={288} w={132} h={74} fill={c.soft} icing={c.paper} drips={[30, 22, 38, 24, 32]} />
    <Tier x={308} y={222} w={104} h={66} fill={c.paper} icing={c.deep} drips={[24, 36, 22, 32]} />
    <Tier x={322} y={166} w={76} h={56} fill={c.wine} icing={c.soft} drips={[22, 32, 24]} />
    <Bloom x={311} y={288} r={14} fill={c.deep} />
    <Bloom x={404} y={223} r={13} fill={c.rose} inner={c.deep} turn={20} />
    {[334, 347, 360, 373, 386].map((x, i) => {
      const y = i % 2 ? 134 : 126;
      return (
        <g key={x}>
          <path d={`M${x - 3.6} ${y}H${x + 3.6}V166H${x - 3.6}Z`} fill={c.paper} {...thin} />
          <path d={`M${x - 3.6} ${y + 14}l7.2 -6M${x - 3.6} ${y + 26}l7.2 -6`} stroke={c.deep} strokeWidth="2.2" />
          <g className="do-light" style={{ transitionDelay: `calc(var(--on) * ${200 + i * 35}ms)`, transformOrigin: `${x}px ${y}px` }}>
            <Flame x={x} y={y - 1} h={21} />
          </g>
        </g>
      );
    })}
  </>
);

/* A string of bulbs, off or on */
function Lights({ x1, y1, x2, y2, sag, n, i0 = 0 }: { x1: number; y1: number; x2: number; y2: number; sag: number; n: number; i0?: number }) {
  const at = hang(x1, y1, x2, y2, sag, n * 2 + 1);
  const bulbs = at.filter((_, i) => i % 2);
  return (
    <>
      <path d={`M${at.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}`} stroke={c.rose} strokeWidth="1.3" />
      {bulbs.map(([x, y], i) => (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
          <path d="M0 7C8 11 9 23 0 28C-9 23 -8 11 0 7Z" fill={c.dusk} stroke={c.line} strokeWidth="1" />
          <g className="do-lamp" style={{ transitionDelay: `calc(var(--on) * ${180 + (i + i0) * 22}ms)` }}>
            <circle cy="18" r="25" fill="url(#occ-lamp)" />
            <path d="M0 7C8 11 9 23 0 28C-9 23 -8 11 0 7Z" fill={c.butter} />
          </g>
          <path d="M-3.6 0H3.6V9H-3.6Z" fill={c.gold} />
        </g>
      ))}
    </>
  );
}

/* A round cushion: plump, with gathered ends */
const Bolster = ({ x, y, w, fill }: { x: number; y: number; w: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M${-w / 2} -28C${-w / 2 + 14} -42 ${w / 2 - 14} -42 ${w / 2} -28Q${w / 2 + 6} -19 ${w / 2} -9C${w / 2 - 14} 3 ${-w / 2 + 14} 3 ${-w / 2} -9Q${-w / 2 - 6} -19 ${-w / 2} -28Z`}
      fill={fill}
      {...line}
    />
    <path d={`M${-w / 2 + 17} -36Q${-w / 2 + 11} -19 ${-w / 2 + 17} -1M${w / 2 - 17} -36Q${w / 2 - 11} -19 ${w / 2 - 17} -1`} stroke={c.gold} strokeWidth="3.4" />
    <circle cx={-w / 2 - 3} cy="-18.5" r="6" fill={c.gold} {...thin} />
    <circle cx={w / 2 + 3} cy="-18.5" r="6" fill={c.gold} {...thin} />
  </g>
);

/* A dhol in a courtyard at night */
export function Parties() {
  // Rope laced from rim to rim, drawn in pairs by a ring below the top rim
  const at = (u: number, y: number, belly: number) => [f1(360 + u * (55 + belly)), f1(y + Math.sqrt(1 - u * u) * 13)];
  const laces = [-0.8, -0.4, 0, 0.4, 0.8].map((u) => {
    const [l1, l2, r1, r2] = [at(u - 0.17, 284, 0), at(u - 0.2, 408, 0), at(u + 0.17, 284, 0), at(u + 0.2, 408, 0)];
    const ring = at(u, 318, 9);
    return { ring, d: `M${l1}L${ring}L${r1}M${l2}Q${at(u - 0.16, 360, 17)} ${ring}Q${at(u + 0.16, 360, 17)} ${r2}` };
  });
  return (
    <>
      <defs>
        <radialGradient id="occ-lamp">
          <stop offset=".2" stopColor={c.butter} stopOpacity=".6" />
          <stop offset="1" stopColor={c.butter} stopOpacity="0" />
        </radialGradient>
      </defs>
      <Ground fill={c.line} />
      <path transform="translate(-60 14)" d="M556 60A25 25 0 1 0 580 96A20 20 0 1 1 556 60Z" fill={c.butter} />
      <Ground y={190} fill={c.wine} />
      <path d="M-300 190H1020M-300 204H1020" stroke={c.gold} strokeWidth="2.2" />
      {[
        [-140, 150],
        [70, 150],
        [265, 190],
        [500, 150],
        [710, 150],
      ].map(([x, w]) => (
        <g key={x}>
          <path d={`${foil(x - 9, 219, w + 18, 220, 7)}Z`} fill={c.deep} {...line} />
          <path d={`${foil(x, 228, w, 210, 7)}Z`} fill={c.line} stroke={c.gold} strokeWidth="2.6" />
        </g>
      ))}
      {[145, 575].map((x) => (
        <g key={x} className="far" transform={`translate(${x} 262)`}>
          <path d="M0 -28V6" stroke={c.gold} strokeWidth="1.6" />
          <circle className="do-lamp" cy="32" r="46" fill="url(#occ-lamp)" style={{ transitionDelay: "calc(var(--on) * 420ms)" }} />
          <path d="M-12 14Q0 -2 12 14ZM-14 14H14V20H-14ZM-10 20H10L13 46H-13ZM-15 46H15V52H-15Z" fill={c.gold} {...thin} />
          <path d="M-6 24H-1V42H-8ZM6 24H1V42H8Z" fill={c.butter} />
        </g>
      ))}
      <Ground y={424} fill={c.line} />
      <path d="M-300 424H1020" stroke={c.gold} strokeWidth="2.2" />
      <Lights x1={-90} y1={10} x2={180} y2={10} sag={50} n={7} />
      <Lights x1={540} y1={10} x2={810} y2={10} sag={50} n={7} i0={4} />
      <Lights x1={180} y1={10} x2={540} y2={10} sag={62} n={9} i0={2} />
      <Lights x1={-60} y1={96} x2={780} y2={96} sag={62} n={20} />
      {/* The rug */}
      <ellipse cx="360" cy="452" rx="262" ry="33" fill={c.deep} stroke={c.gold} strokeWidth="2.4" />
      <ellipse cx="360" cy="451" rx="240" ry="25" stroke={c.butter} strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      <Bolster x={208} y={458} w={112} fill={c.soft} />
      <Bolster x={512} y={458} w={112} fill={c.rose} />
      {/* The dhol */}
      <g transform="translate(36 43.4) scale(.9)">
        <path d="M304 292C286 330 286 376 304 414V420A56 14 0 0 0 416 420V414C434 376 434 330 416 292Z" fill={c.deep} {...line} />
        {laces.map(({ d, ring }, i) => (
          <g key={i}>
            <path d={d} stroke={c.line} strokeWidth="4.6" strokeLinecap="round" />
            <path d={d} stroke={c.paper} strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx={ring[0]} cy={ring[1]} rx={i % 4 ? 5.4 : 3.6} ry="6" fill={c.gold} {...thin} />
          </g>
        ))}
        <path d="M303 414A57 14 0 0 0 417 414V428A57 14 0 0 1 303 428Z" fill={c.gold} {...line} />
        <path d="M303 278V292A57 14 0 0 0 417 292V278Z" fill={c.gold} {...line} />
        <ellipse cx="360" cy="278" rx="57" ry="14" fill={c.gold} {...line} />
        <ellipse cx="360" cy="278" rx="48" ry="10.4" fill={c.paper} {...thin} />
        {[
          [305, 296],
          [415, 296],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${i ? -9 : 9})`}>
            <path d="M0 0V22" stroke={c.gold} strokeWidth="3" />
            <path d="M-6 26L-8 56H8L6 26Z" fill={c.coral} {...thin} />
            <path d="M-3 32L-4 55M3 32L4 55" {...thin} strokeWidth="0.8" />
            <circle cy="23" r="6" fill={c.gold} {...thin} />
          </g>
        ))}
        <path d="M322 268L396 283" stroke={c.line} strokeWidth="7.6" strokeLinecap="round" />
        <path d="M322 268L396 283" stroke={c.gold} strokeWidth="4.8" strokeLinecap="round" />
        <path d="M404 262Q360 268 330 284Q320 290 318 282" stroke={c.line} strokeWidth="7.6" strokeLinecap="round" />
        <path d="M404 262Q360 268 330 284Q320 290 318 282" stroke={c.peach} strokeWidth="4.8" strokeLinecap="round" />
      </g>
    </>
  );
}

/* A front door with lamps and a rangoli */
export function Housewarmings() {
  const door = (
    <>
      <path d="M288 178H360V424H288Z" fill={c.wine} {...line} />
      <path d="M298 190H350V256H298ZM298 268H350V334H298ZM298 346H350V412H298Z" fill={wineDeep} stroke={c.rose} strokeWidth="1.6" />
      {[223, 301, 379].map((y) => (
        <path key={y} d={`M324 ${y - 20}Q331 ${y} 324 ${y + 20}Q317 ${y} 324 ${y - 20}ZM306 ${y}Q324 ${y - 7} 342 ${y}Q324 ${y + 7} 306 ${y}Z`} fill={c.rose} />
      ))}
      <circle cx="353" cy="301" r="4" fill={c.gold} {...thin} />
    </>
  );
  return (
    <>
      <defs>
        <linearGradient id="occ-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.gold} />
          <stop offset="1" stopColor={c.butter} />
        </linearGradient>
      </defs>
      <Ground fill={c.soft} />
      <Fringe x={-300} y={-20} w={1320} h={36} n={33} d={11} fill={c.wine} />
      {/* Windows */}
      <Both>
        <g className="far" transform="translate(20 0)">
          <path d={`${foil(72, 176, 92, 132, 7)}Z`} fill={c.deep} {...line} />
          <path d={`${foil(81, 187, 74, 113, 7)}Z`} fill={c.wine} stroke={c.gold} strokeWidth="2.4" />
          <path d="M118 188V300M81 246H155" stroke={c.gold} strokeWidth="2" />
          <path d="M64 306H172V320H64Z" fill={c.gold} {...line} />
        </g>
      </Both>
      {/* The doorway */}
      <path d="M252 172A108 108 0 0 1 468 172Z" fill={c.deep} {...line} />
      <path d="M266 172A94 94 0 0 1 454 172Z" fill={c.paper} stroke={c.gold} strokeWidth="2.6" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} transform={`rotate(${-77 + i * 25.7} 360 170)`} d="M360 166C346 138 348 106 360 86C372 106 374 138 360 166Z" fill={i % 2 ? c.soft : c.rose} {...thin} />
      ))}
      <path d="M334 172A26 26 0 0 1 386 172Z" fill={c.gold} {...line} />
      <path d="M262 164H458V430H432V184H288V430H262Z" fill={c.deep} {...line} />
      <path d="M250 158H470V178H250Z" fill={c.gold} {...line} />
      <path d="M260 168H460" stroke={c.wine} strokeWidth="2.4" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M288 178H432V424H288Z" fill="url(#occ-glow)" {...line} />
      <path d={foil(306, 214, 108, 210, 7)} fill={c.butter} stroke={c.gold} strokeWidth="2.4" />
      <Both>
        <g className="do-door">{door}</g>
        {[214, 262, 310, 358, 406].map((y) => (
          <path key={y} d={`M275 ${y - 13}Q282 ${y} 275 ${y + 13}Q268 ${y} 275 ${y - 13}Z`} fill={c.gold} />
        ))}
      </Both>
      <Ground y={430} fill={red} edge />
      <path d="M240 424H480V438H240Z" fill={c.paper} {...line} />
      {/* The toran */}
      {Array.from({ length: 9 }, (_, i) => (
        <Leaf key={i} x={272 + i * 22} y={180} l={i % 2 ? 22 : 28} a={180} />
      ))}
      <Marigolds r={7} at={Array.from({ length: 17 }, (_, i) => [264 + i * 12, 178])} />
      <Both>
        <Drop x={256} y={184} n={6} r={7} />
        <path d="M184 384H232L226 430H190Z" fill={c.deep} {...line} />
        <path d="M187 398H229" stroke={c.gold} strokeWidth="2.6" />
        <Leaf x={208} y={384} l={52} a={-34} />
        <Leaf x={208} y={384} l={52} a={34} />
        <Leaf x={208} y={384} l={60} a={0} />
        <Bloom x={194} y={346} r={13} fill={c.paper} inner={c.rose} />
        <Bloom x={222} y={350} r={13} fill={c.deep} turn={20} />
        <Diya x={158} y={456} />
        <Diya x={222} y={474} s={1.1} />
      </Both>
      {/* The rangoli, lying on the floor */}
      <g transform="translate(360 463) scale(.92 .23)">
        <circle r="100" fill={c.deep} stroke={c.butter} strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} d="M0 -46C-20 -62 -18 -84 0 -98C18 -84 20 -62 0 -46Z" fill={i % 2 ? c.gold : c.paper} />
        ))}
        <circle r="50" fill={c.soft} />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 45})`} d="M0 0C-16 -16 -13 -36 0 -46C13 -36 16 -16 0 0Z" fill={i % 2 ? c.deep : c.wine} />
        ))}
        <circle r="12" fill={c.gold} />
      </g>
    </>
  );
}

/* A swing for two in a garden arch */
export function Anniversaries() {
  const over = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI - (Math.PI * i) / 10;
    return [f1(360 + 153 * Math.cos(a)), f1(206 - 153 * Math.sin(a))];
  });
  const bush = (x: number, y: number, s: number, fill: string) => (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-92 40C-104 10 -84 -12 -62 -10C-58 -38 -22 -46 -6 -28C14 -50 52 -38 54 -12C82 -14 100 12 90 40Z"
      fill={fill}
      {...line}
      strokeWidth={1.7 / s}
    />
  );
  return (
    <>
      <Ground fill={c.rose} />
      <circle cx="360" cy="210" r="205" fill={c.soft} />
      {bush(96, 392, 1.25, c.deep)}
      {bush(624, 392, 1.25, c.deep)}
      {bush(-60, 380, 1.4, c.wine)}
      {bush(780, 380, 1.4, c.wine)}
      {bush(208, 408, 0.8, c.wine)}
      {bush(514, 408, 0.8, c.wine)}
      <Both>
        {[
          [58, 392],
          [112, 366],
          [148, 404],
          [84, 424],
        ].map(([x, y], i) => (
          <Bloom key={i} x={x} y={y} r={13} fill={i % 2 ? c.soft : c.paper} inner={c.deep} turn={i * 25} />
        ))}
      </Both>
      <Ground y={436} fill={c.blush} edge />
      {/* The arch */}
      <path d="M196 444V206A164 164 0 0 1 524 206V444H502V206A142 142 0 0 0 218 206V444Z" fill={c.paper} {...line} />
      <path d="M207 444V206A153 153 0 0 1 513 206V444" stroke={c.gold} strokeWidth="2" />
      <path d="M190 432H224V448H190ZM496 432H530V448H496Z" fill={c.gold} {...line} />
      <Both>
        {[252, 300, 348, 396].map((y, i) => (
          <Leaf key={y} x={207} y={y} l={22} a={i % 2 ? 58 : -58} />
        ))}
      </Both>
      {over.map(([x, y], i) => (
        <g key={i}>
          <Leaf x={x} y={y} l={27} a={-90 + i * 18 - 48} />
          <Leaf x={x} y={y} l={27} a={-90 + i * 18 + 48} />
        </g>
      ))}
      {over.map(([x, y], i) => (
        <Bloom key={i} x={x} y={y} r={i % 2 ? 15 : 20} fill={[c.deep, c.paper, c.wine, c.soft][i % 4]} inner={i % 4 === 1 || i % 4 === 3 ? c.deep : c.soft} turn={i * 17} />
      ))}
      <g className="do-swing">
        <path d="M304 66V366M416 66V366" {...line} strokeWidth="2.4" />
        <Marigolds r={6.6} at={Array.from({ length: 22 }, (_, i) => [304, 78 + i * 11.8])} />
        <Marigolds r={6.6} at={Array.from({ length: 22 }, (_, i) => [416, 78 + i * 11.8])} />
        <path d="M312 366V290Q312 276 326 276Q336 258 360 258Q384 258 394 276Q408 276 408 290V366Z" fill={c.wine} {...line} />
        <path d="M320 366V292Q320 284 331 284Q340 267 360 267Q380 267 389 284Q400 284 400 292V366" stroke={c.gold} strokeWidth="2.2" />
        <path d="M360 274Q367 284 360 294Q353 284 360 274Z" fill={c.gold} />
        <path d="M322 310Q341 304 358 310Q363 336 358 364H322Q317 336 322 310Z" fill={c.soft} {...line} />
        <path d="M362 310Q379 304 398 310Q403 336 398 364H362Q357 336 362 310Z" fill={c.deep} {...line} />
        <path d="M340 324Q346 336 340 348Q334 336 340 324ZM380 324Q386 336 380 348Q374 336 380 324Z" fill={c.gold} />
        <path d="M292 364H428V380H292Z" fill={c.gold} {...line} />
        <Fringe x={296} y={380} w={128} h={6} n={8} d={8} fill={c.wine} />
      </g>
    </>
  );
}
