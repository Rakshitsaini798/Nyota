/**
 * The scenes of the folding invitation: the four events, and "Coming soon" behind its veil. "Others" is only
 * for the sample invitation in Create, for an event with a name of its own.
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
/** Haldi: the paste in the bowl, and the warm wall behind it. */
const paste = "#efa92b";
const butterDeep = "#fde3a4";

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

/* A bowl of haldi paste on its low seat, with a garland of marigolds that settles over it */
export function Haldi() {
  const strings = [
    [282, 108, 5],
    [310, 122, 3],
    [410, 122, 3],
    [438, 108, 5],
  ] as const;
  return (
    <>
      <Ground fill={butterDeep} />
      {/* Drapes at both sides, tied back */}
      <Both>
        <path d="M-300 0H126C120 96 92 164 34 214C70 268 84 350 88 440H-300Z" fill={c.rose} {...line} />
        <path
          d="M96 20C88 110 62 168 16 208M56 20C48 104 30 160 -8 200M14 20C8 96 -8 150 -36 190M24 226C52 288 62 360 66 436M-4 232C20 300 30 370 34 436M-40 236C-22 300 -12 370 -8 436"
          {...thin}
          opacity=".55"
        />
        <path d="M44 206C14 224 -20 232 -300 236V214C-30 210 8 204 38 190Z" fill={c.wine} {...line} />
        <Bloom x={38} y={206} r={17} fill={c.deep} />
      </Both>
      {/* The arch */}
      <path d="M186 430V232A174 174 0 0 1 534 232V430Z" fill={c.deep} {...line} />
      <path d="M197 430V232A163 163 0 0 1 523 232V430" stroke={c.wine} strokeWidth="1.2" />
      <path d={`${foil(222, 88, 276, 342, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="5" />
      <Both>
        {[286, 340, 394].map((y) => (
          <path key={y} d={`M209 ${y - 15}q7 9 0 19q-7 -10 0 -19ZM209 ${y + 4}v11`} fill={c.gold} {...thin} />
        ))}
      </Both>
      {strings.map(([x, y, n]) => (
        <Drop key={x} x={x} y={y} n={n} r={5.6} />
      ))}
      <Ground y={430} fill={c.turmeric} edge />
      {/* Pots of petals */}
      <Both>
        <g className="far" transform="translate(148 446)">
          <Pot />
        </g>
      </Both>
      {/* The petals drawn on the floor, under the seat */}
      <g transform="translate(360 455) scale(1.5 .3)">
        <circle r="96" fill={c.rose} {...line} strokeWidth="1.4" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 22.5})`} d="M0 -64C-13 -74 -12 -86 0 -95C12 -86 13 -74 0 -64Z" fill={i % 2 ? c.wine : c.paper} />
        ))}
      </g>
      {/* The seat: turned legs, a carved front, and a cushion */}
      <Both>
        <path d="M282 398H304L300 414Q308 424 300 436L303 452H283L286 436Q278 424 286 414Z" fill={c.gold} {...line} />
        <path d="M284 425H302" {...thin} />
      </Both>
      <path d="M268 368H452V402Q440 414 429 402Q417 414 406 402Q394 414 383 402Q371 414 360 402Q349 414 337 402Q326 414 314 402Q303 414 291 402Q280 414 268 402Z" fill={c.wine} {...line} />
      {[291, 325.5, 360, 394.5, 429].map((x) => (
        <path key={x} d={`M${x} 376Q${x + 7} 385 ${x} 396Q${x - 7} 385 ${x} 376Z`} fill={c.gold} />
      ))}
      <path d="M258 354H462V370H258Z" fill={c.deep} {...line} />
      <path d="M264 362H456" stroke={c.gold} strokeWidth="2.4" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M274 354C266 344 270 334 284 333H436C450 334 454 344 446 354Z" fill={c.soft} {...line} />
      <path d="M284 340Q360 346 436 340" {...thin} opacity=".5" />
      {/* Mango leaves behind the bowl */}
      <Both>
        <Leaf x={318} y={322} l={48} a={-66} />
        <Leaf x={320} y={312} l={50} a={-38} />
        <Leaf x={328} y={300} l={44} a={-14} />
      </Both>
      {/* The brass bowl, and the paste in it */}
      <path d="M296 276C298 312 324 330 360 330C396 330 422 312 424 276Z" fill={c.gold} {...line} />
      <path d="M311 297Q360 311 409 297" stroke={c.wine} strokeWidth="2.6" />
      <path d="M318 307Q360 319 402 307" {...thin} opacity=".6" />
      <path d="M307 286C309 298 315 308 324 316" stroke={c.butter} strokeWidth="4" strokeLinecap="round" />
      <path d="M334 328H386L394 336H326Z" fill={c.gold} {...line} />
      <path d="M306 274C310 250 330 254 340 244C350 232 372 230 382 243C394 252 412 252 414 274Z" fill={paste} {...line} />
      <path d="M330 264C344 252 376 252 382 262C386 270 360 272 354 264" {...thin} strokeWidth="1.5" />
      <path d="M288 270Q288 266 294 266H426Q432 266 432 270Q432 280 422 280H298Q288 280 288 270Z" fill={c.gold} {...line} />
      <path d="M297 271.5H404" stroke={c.butter} strokeWidth="2.2" strokeLinecap="round" />
      <Bloom x={288} y={346} r={14} fill={c.deep} />
      <Bloom x={434} y={347} r={13} fill={c.paper} inner={c.rose} turn={20} />
      <g className="do-drape">
        <Marigolds r={7.4} at={hang(170, 34, 360, 60, 58, 24)} />
        <Marigolds r={7.4} at={hang(360, 60, 550, 34, 58, 24).slice(1)} />
        <Both>
          <Drop x={170} y={44} n={6} r={7.4} />
          <Marigolds r={7.4} at={hang(-60, 30, 170, 34, 46, 20).slice(0, -1)} />
        </Both>
        <Leaf x={360} y={68} l={28} a={-62} />
        <Leaf x={360} y={68} l={28} a={62} />
        <Drop x={360} y={86} n={3} r={7.4} />
        <Bloom x={360} y={64} r={21} fill={c.wine} />
      </g>
      <Fringe x={-300} y={-20} w={1320} h={44} n={33} d={13} fill={c.deep} />
    </>
  );
}

/* A string of bulbs, off or on. `glow` is the light around them, see Glow */
function Lights({
  x1,
  y1,
  x2,
  y2,
  sag,
  n,
  i0 = 0,
  glow,
  wire = c.rose,
  off = c.dusk,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag: number;
  n: number;
  i0?: number;
  glow: string;
  wire?: string;
  off?: string;
}) {
  const at = hang(x1, y1, x2, y2, sag, n * 2 + 1);
  const bulbs = at.filter((_, i) => i % 2);
  return (
    <>
      <path d={`M${at.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}`} stroke={wire} strokeWidth="1.3" />
      {bulbs.map(([x, y], i) => (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
          <path d="M0 7C8 11 9 23 0 28C-9 23 -8 11 0 7Z" fill={off} stroke={c.line} strokeWidth="1" />
          <g className="do-lamp" style={{ transitionDelay: `calc(var(--on) * ${180 + (i + i0) * 22}ms)` }}>
            <circle cy="18" r="25" fill={`url(#${glow})`} />
            <path d="M0 7C8 11 9 23 0 28C-9 23 -8 11 0 7Z" fill={c.butter} />
          </g>
          <path d="M-3.6 0H3.6V9H-3.6Z" fill={c.gold} />
        </g>
      ))}
    </>
  );
}

const Glow = ({ id }: { id: string }) => (
  <defs>
    <radialGradient id={id}>
      <stop offset=".2" stopColor={c.butter} stopOpacity=".6" />
      <stop offset="1" stopColor={c.butter} stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* A chair for one of the two, standing on 0, 0 */
const Throne = ({ fill, seat }: { fill: string; seat: string }) => (
  <g>
    <path d="M-34 -36C-40 -22 -32 -14 -38 0H-27C-24 -14 -22 -22 -20 -36ZM34 -36C40 -22 32 -14 38 0H27C24 -14 22 -22 20 -36Z" fill={c.gold} {...line} />
    <path d="M-34 -50V-120C-36 -146 -22 -146 -14 -156C-8 -166 8 -166 14 -156C22 -146 36 -146 34 -120V-50Z" fill={c.gold} {...line} />
    <path d="M-25 -52V-118C-26 -136 -15 -136 -8 -146C-4 -152 4 -152 8 -146C15 -136 26 -136 25 -118V-52Z" fill={fill} {...thin} />
    <path d="M-25 -116L0 -92L25 -116M-25 -88L0 -64L25 -88M-14 -137L25 -100M14 -137L-25 -100M-25 -72L-8 -56M25 -72L8 -56" {...thin} opacity=".45" />
    {[
      [0, -120],
      [-13, -105],
      [13, -105],
      [0, -92],
      [-13, -77],
      [13, -77],
    ].map(([x, y]) => (
      <circle key={`${x} ${y}`} cx={x} cy={y} r="2.4" fill={c.gold} {...thin} strokeWidth="0.8" />
    ))}
    <path d="M-30 -56C-33 -64 -26 -68 -18 -67H18C26 -68 33 -64 30 -56V-48H-30Z" fill={seat} {...line} />
    <path d="M-40 -50H40V-36H-40Z" fill={c.gold} {...line} />
    <path d="M-33 -43H33" stroke={c.wine} strokeWidth="2.2" strokeDasharray="1 7" strokeLinecap="round" />
    <path d="M-34 -84C-46 -88 -50 -78 -42 -74C-38 -72 -41 -60 -40 -50H-32C-32 -62 -32 -70 -34 -76ZM34 -84C46 -88 50 -78 42 -74C38 -72 41 -60 40 -50H32C32 -62 32 -70 34 -76Z" fill={c.gold} {...line} />
    <path d="M0 -176Q8 -167 0 -157Q-8 -167 0 -176Z" fill={c.deep} {...thin} />
  </g>
);

/* A tall gold stand with a cloud of flowers on it, standing on 0, 0 */
const Flowers = () => (
  <g>
    <path d="M-20 0C-20 -10 -8 -10 -6 -18L-4 -92H4L6 -18C8 -10 20 -10 20 0Z" fill={c.gold} {...line} />
    <path d="M-26 -104H26C24 -92 14 -86 0 -86C-14 -86 -24 -92 -26 -104Z" fill={c.gold} {...line} />
    {[
      [-34, -118, -84],
      [34, -118, 84],
      [-30, -146, -48],
      [30, -146, 48],
      [-10, -166, -14],
      [12, -166, 16],
      [-20, -102, -128],
      [20, -102, 128],
    ].map(([x, y, a]) => (
      <Leaf key={`${x} ${y}`} x={x} y={y} l={25} a={a} />
    ))}
    <Bloom x={0} y={-156} r={21} fill={c.soft} inner={c.deep} />
    <Bloom x={-27} y={-134} r={21} fill={c.deep} turn={15} />
    <Bloom x={28} y={-134} r={20} fill={c.paper} inner={c.rose} turn={30} />
    <Bloom x={-22} y={-106} r={17} fill={c.paper} inner={c.rose} turn={10} />
    <Bloom x={23} y={-105} r={18} fill={c.deep} turn={44} />
    <Bloom x={0} y={-122} r={22} fill={c.rose} inner={c.wine} turn={22} />
  </g>
);

/* The stage of the evening: two chairs under the lights */
export function Receptions() {
  /** Strings of small lamps behind the chairs. */
  const rain = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => ({ x: 360 + i * 32, y: 82 + i * i * 5.4, n: Math.round((250 - i * i * 4.6) / 21), i: Math.abs(i) }));
  return (
    <>
      <Glow id="occ-lamp-r" />
      <Ground fill={c.night} />
      <path d="M150 424V238A210 210 0 0 1 570 238V424Z" fill={c.wine} {...line} />
      <path d="M161 424V238A199 199 0 0 1 559 238V424" stroke={c.gold} strokeWidth="1.8" />
      <path d={`${foil(186, 62, 348, 362, 9)}Z`} fill={wineDeep} stroke={c.gold} strokeWidth="5" />
      {rain.map(({ x, y, n, i }) => (
        <g key={x}>
          <path d={`M${x} ${y}V${y + n * 21}`} stroke={c.rose} strokeWidth="1" opacity=".5" />
          {Array.from({ length: n }, (_, j) => (
            <circle key={j} cx={x} cy={y + 14 + j * 21} r="2.9" fill={c.dusk} />
          ))}
          <g className="do-lamp" style={{ transitionDelay: `calc(var(--on) * ${240 + i * 55}ms)` }}>
            {Array.from({ length: n }, (_, j) => (
              <g key={j}>
                <circle cx={x} cy={y + 14 + j * 21} r="9" fill="url(#occ-lamp-r)" />
                <circle cx={x} cy={y + 14 + j * 21} r="3.1" fill={c.butter} />
              </g>
            ))}
          </g>
        </g>
      ))}
      {/* The drapes, gathered at both sides */}
      <Both>
        <path d="M-300 0H168C160 90 138 150 92 196C128 262 134 340 138 436H-300Z" fill={c.wine} {...line} />
        <path
          d="M138 20C132 100 108 154 74 190M100 20C94 96 76 148 50 184M60 20C56 90 42 140 22 180M18 20C14 86 2 136 -12 176M84 208C104 270 108 350 110 432M62 212C78 276 80 350 82 432M34 214C46 276 48 350 50 432M2 214C10 276 12 350 12 432"
          {...thin}
          stroke={c.night}
          opacity=".8"
        />
        <path d="M168 20C160 90 138 150 92 196" stroke={c.gold} strokeWidth="2.4" />
        <path d="M98 186C66 206 20 212 -300 214V192C10 192 56 188 90 168Z" fill={c.deep} {...line} />
        <Bloom x={90} y={184} r={19} fill={c.paper} inner={c.rose} />
      </Both>
      {/* The stage */}
      <Ground y={436} fill={c.night} />
      <path d="M96 408H624V424H96Z" fill={c.gold} {...line} />
      <path d="M72 424H648V452H72Z" fill={c.wine} {...line} />
      <path d="M72 438H648" stroke={c.gold} strokeWidth="2" strokeDasharray="1 11" strokeLinecap="round" />
      <path d="M-300 452H1020" stroke={c.gold} strokeWidth="2.2" />
      <Both>
        <g className="far" transform="translate(176 410)">
          <Flowers />
        </g>
      </Both>
      <g transform="translate(313 410) scale(1.02)">
        <Throne fill={c.deep} seat={c.soft} />
      </g>
      <g transform="translate(407 410) scale(1.02)">
        <Throne fill={c.soft} seat={c.deep} />
      </g>
      {/* Flowers along the foot of the stage */}
      {[-250, -196, -142, -72, 0, 72, 142, 196, 250].map((x, i) => (
        <g key={x}>
          <Leaf x={360 + x} y={456} l={26} a={-70} />
          <Leaf x={360 + x} y={456} l={26} a={70} />
          <Bloom x={360 + x} y={452} r={i % 2 ? 13 : 16} fill={[c.deep, c.paper, c.rose][i % 3]} inner={i % 3 === 1 ? c.rose : c.soft} turn={i * 21} />
        </g>
      ))}
      {/* The chandelier */}
      <path d="M360 20V96" stroke={c.gold} strokeWidth="2.6" />
      <path
        d="M306 128C306 150 330 152 344 138Q352 130 360 130Q368 130 376 138C390 152 414 150 414 128M330 126C330 140 344 142 352 130M390 126C390 140 376 142 368 130"
        stroke={c.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M306 128C306 150 330 152 344 138Q352 130 360 130Q368 130 376 138C390 152 414 150 414 128M330 126C330 140 344 142 352 130M390 126C390 140 376 142 368 130"
        stroke={c.gold}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M360 84C374 94 372 108 366 116C378 124 374 144 360 154C346 144 342 124 354 116C348 108 346 94 360 84Z" fill={c.gold} {...line} />
      <path d="M360 156q-6 8 0 17q6 -9 0 -17Z" fill={c.soft} {...thin} />
      {[306, 330, 360, 390, 414].map((x, i) => {
        const y = [122, 120, 80, 120, 122][i];
        return i === 2 ? null : (
          <g key={x}>
            <path d={`M${x - 6} ${y}H${x + 6}V${y + 6}H${x - 6}Z`} fill={c.gold} {...thin} />
            <path d={`M${x - 3} ${y - 14}H${x + 3}V${y}H${x - 3}Z`} fill={c.paper} {...thin} />
            <g className="do-lamp" style={{ transitionDelay: "calc(var(--on) * 180ms)" }}>
              <circle cx={x} cy={y - 22} r="24" fill="url(#occ-lamp-r)" />
              <Flame x={x} y={y - 14} h={16} />
            </g>
          </g>
        );
      })}
      <Lights x1={-110} y1={24} x2={170} y2={24} sag={34} n={7} i0={6} glow="occ-lamp-r" />
      <Lights x1={550} y1={24} x2={830} y2={24} sag={34} n={7} i0={6} glow="occ-lamp-r" />
      <Fringe x={-300} y={-20} w={1320} h={44} n={33} d={13} fill={c.deep} />
    </>
  );
}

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

/* What comes later: a small cake and a string of lights, behind a veil that opens only a little */
export function Soon() {
  // The lower edge of the veil, in soft folds
  const hem = "q-10.5 9 -21 4t-21 -4".repeat(15);
  const veil = (
    <>
      <path d={`M-300 -20H356C350 120 330 280 337 478${hem}V-20Z`} fill="#f8c6c4" opacity=".8" />
      <path d={`M356 -20C350 120 330 280 337 478${hem}`} stroke={c.deep} strokeWidth="1.5" opacity=".7" />
      <path d="M335.6 456H-300" stroke={c.gold} strokeWidth="2.4" />
      <path
        d="M312 -20C306 130 290 290 295 476M262 -20C258 130 246 290 247 476M206 -20C204 130 196 290 199 476M146 -20C146 130 144 290 144 476M84 -20C86 130 88 290 89 476M20 -20C24 130 30 290 34 476M-46 -20C-40 130 -26 290 -21 476"
        stroke={c.deep}
        strokeWidth="1.1"
        opacity=".3"
        strokeLinecap="round"
      />
    </>
  );
  return (
    <>
      <Glow id="occ-lamp-s" />
      <Ground fill={c.blush} />
      <Lights x1={-60} y1={34} x2={230} y2={34} sag={44} n={7} glow="occ-lamp-s" wire={c.wine} off={c.peach} />
      <Lights x1={490} y1={34} x2={780} y2={34} sag={44} n={7} glow="occ-lamp-s" wire={c.wine} off={c.peach} />
      <Lights x1={230} y1={34} x2={490} y2={34} sag={52} n={6} glow="occ-lamp-s" wire={c.wine} off={c.peach} />
      <Ground y={416} fill="#fbdcd8" edge />
      <Fringe x={-300} y={416} w={1320} h={16} n={44} d={9} fill={c.paper} />
      <path d="M346 384H374L382 414H338Z" fill={c.gold} {...line} />
      <path d="M322 412H398V421H322Z" fill={c.gold} {...line} />
      <path d="M294 374H426Q423 388 408 388H312Q297 388 294 374Z" fill={c.gold} {...line} />
      <Tier x={304} y={312} w={112} h={62} fill={c.soft} icing={c.paper} drips={[26, 20, 32, 22, 28]} />
      <Tier x={322} y={260} w={76} h={52} fill={c.paper} icing={c.deep} drips={[20, 30, 22]} />
      <Bloom x={326} y={312} r={12} fill={c.deep} />
      <path d="M356.4 224H363.6V260H356.4Z" fill={c.paper} {...thin} />
      <path d="M356.4 238l7.2 -6M356.4 250l7.2 -6" stroke={c.deep} strokeWidth="2.2" />
      <Flame x={360} y={223} h={22} />
      <g className="do-part">{veil}</g>
      <g transform="translate(720 0) scale(-1 1)">
        <g className="do-part">{veil}</g>
      </g>
      <Fringe x={-300} y={-20} w={1320} h={40} n={33} d={12} fill={c.rose} />
    </>
  );
}

/* For the sample invitation only: an event with a name of its own, under strings of flowers */
export const Others = () => (
  <>
    <Ground fill={c.deep} />
    <path d={`${foil(170, 40, 380, 390, 9)}Z`} fill={c.wine} {...line} />
    <path d={`${foil(186, 58, 348, 372, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="5" />
    {(
      [
        [232, 118, 9],
        [274, 84, 6],
        [317, 66, 10],
        [360, 60, 7],
        [403, 66, 10],
        [446, 84, 6],
        [488, 118, 9],
      ] as const
    ).map(([x, y, n]) => (
      <Drop key={x} x={x} y={y} n={n} r={7} />
    ))}
    <Both>
      <g className="far" transform="translate(120 446)">
        <Pot />
      </g>
    </Both>
    <Ground y={430} fill={red} edge />
    <path d="M276 426H444Q440 448 414 448H306Q280 448 276 426Z" fill={c.gold} {...line} />
    <path d="M290 434H430" stroke={c.butter} strokeWidth="2.4" strokeLinecap="round" />
    <Both>
      <Leaf x={308} y={414} l={44} a={-72} />
      <Leaf x={316} y={398} l={44} a={-36} />
      <Diya x={226} y={470} s={1.2} />
      <Diya x={160} y={482} />
    </Both>
    <Bloom x={318} y={404} r={27} fill={c.soft} inner={c.deep} turn={10} />
    <Bloom x={402} y={404} r={27} fill={c.deep} turn={24} />
    <Bloom x={360} y={384} r={33} fill={c.paper} inner={c.rose} />
    <Fringe x={-300} y={-20} w={1320} h={44} n={33} d={13} fill={c.wine} />
  </>
);
