/**
 * World A's cast and props. Flat, warm colour with one fine line, like the
 * painted cels of an old animated film.
 */
import type { ReactNode } from "react";
import { f1, polar } from "../geom";

export const c = {
  line: "#4a2438",
  paper: "#fffaf4",
  blush: "#fde3df",
  rose: "#f4a9ad",
  deep: "#d4516a",
  wine: "#8e3b4e",
  gold: "#f6b63a",
  butter: "#fee3a6",
  teal: "#17707a",
  aqua: "#8ed0c8",
  mint: "#d2ece3",
  leaf: "#6f9f5e",
  spring: "#cfe5b6",
  plum: "#4f2950",
  lilac: "#cdaedd",
  coral: "#e6754d",
  peach: "#fbc9a8",
  skin: "#cf9169",
  dusk: "#a96846",
  hair: "#33202c",
} as const;

export const pen = { stroke: c.line, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Closed eyes, a bindi if there is one, and a small smile. */
const Face = ({ x, y, bindi, s = 1 }: { x: number; y: number; bindi?: boolean; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c.line} strokeWidth="2.2" strokeLinecap="round">
    <path d="M-17 0Q-11 6 -5 0M5 0Q11 6 17 0M-7 17Q0 23 7 17" />
    {bindi && <circle cy="-13" r="3" fill={c.deep} stroke="none" />}
    <circle cx="-17" cy="11" r="5" fill={c.deep} opacity=".35" stroke="none" />
    <circle cx="17" cy="11" r="5" fill={c.deep} opacity=".35" stroke="none" />
  </g>
);

/** Small marigold heads along a line of points. */
export const Marigolds = ({ at, r = 8 }: { at: [number, number][]; r?: number }) => (
  <>
    {at.map(([x, y], i) => (
      <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
        <circle r={r} fill={i % 3 === 1 ? c.coral : c.gold} stroke={c.line} strokeWidth="1.2" />
        <path d={`M${-r * 0.45} 0A${r * 0.45} ${r * 0.45} 0 0 1 ${r * 0.45} 0`} fill="none" stroke={c.line} strokeWidth="1" opacity=".55" />
      </g>
    ))}
  </>
);

/** Points along a hanging curve. */
export const hang = (x1: number, y1: number, x2: number, y2: number, sag: number, n: number): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1);
    return [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + 4 * sag * u * (1 - u)];
  });

/** The bride, 200 wide and 500 tall, standing on y = 500. */
export function Bride() {
  return (
    <g>
      <path d="M100 6C52 6 40 56 42 108C36 230 26 370 14 492H186C174 370 164 230 158 108C160 56 148 6 100 6Z" fill={c.wine} {...pen} />
      <path d="M68 232C46 320 20 420 6 490C62 506 138 506 194 490C180 420 154 320 132 232Z" fill={c.deep} {...pen} />
      <path d="M16 452C68 470 132 470 184 452L194 490C138 506 62 506 6 490Z" fill={c.gold} {...pen} />
      <path d="M12 470C68 488 132 488 188 470" fill="none" stroke={c.wine} strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M84 238C70 320 56 390 48 458M100 238V464M116 238C130 320 144 390 152 458" fill="none" stroke={c.line} strokeWidth="1.4" opacity=".5" />
      {[
        [66, 330],
        [100, 320],
        [134, 330],
        [52, 398],
        [84, 392],
        [116, 392],
        [148, 398],
      ].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 9}L${x + 6} ${y}L${x} ${y + 9}L${x - 6} ${y}Z`} fill={c.gold} />
      ))}
      <path d="M90 110H110V140H90Z" fill={c.skin} />
      <path d="M64 146C74 134 88 132 100 142C112 132 126 134 136 146L132 206H68Z" fill={c.gold} {...pen} />
      <path d="M70 206H130L134 236H66Z" fill={c.skin} />
      <path d="M66 234H134" {...pen} strokeWidth="5" stroke={c.gold} />
      <path d="M100 26C74 26 66 50 68 76C70 100 84 118 100 118C116 118 130 100 132 76C134 50 126 26 100 26Z" fill={c.skin} {...pen} />
      <path d="M100 24C70 22 60 48 64 82C70 66 86 58 100 36C114 58 130 66 136 82C140 48 130 22 100 24Z" fill={c.hair} />
      <path d="M100 28V44" stroke={c.gold} strokeWidth="2.4" />
      <circle cx="100" cy="47" r="4.4" fill={c.gold} stroke={c.line} strokeWidth="1" />
      <Face x={100} y={76} bindi />
      <circle cx="67" cy="96" r="5" fill={c.gold} stroke={c.line} strokeWidth="1.2" />
      <circle cx="133" cy="96" r="5" fill={c.gold} stroke={c.line} strokeWidth="1.2" />
      <path d="M100 6C58 6 46 48 48 100C52 74 64 24 100 24C136 24 148 74 152 100C154 48 142 6 100 6Z" fill={c.wine} {...pen} />
      <path d="M49 92C54 66 66 21 100 21C134 21 146 66 151 92" fill="none" stroke={c.gold} strokeWidth="3.4" strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M78 140Q100 172 122 140" fill="none" stroke={c.wine} strokeWidth="5" />
      <path d="M80 141Q100 168 120 141" fill="none" stroke={c.butter} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M68 152C50 184 52 214 88 222" fill="none" stroke={c.line} strokeWidth="20" strokeLinecap="round" />
      <path d="M68 152C50 184 52 214 88 222" fill="none" stroke={c.skin} strokeWidth="16" strokeLinecap="round" />
      <path d="M132 152C152 180 156 200 138 214" fill="none" stroke={c.line} strokeWidth="20" strokeLinecap="round" />
      <path d="M132 152C152 180 156 200 138 214" fill="none" stroke={c.skin} strokeWidth="16" strokeLinecap="round" />
      <path d="M62 198L74 190M146 190L156 200" stroke={c.gold} strokeWidth="6" />
    </g>
  );
}

/** The groom, the same height, with his marigold turban. */
export function Groom() {
  return (
    <g>
      <path d="M72 396L76 478H94L96 396ZM104 396L106 478H124L128 396Z" fill={c.paper} {...pen} />
      <path d="M70 480C60 482 48 490 50 498H96V478H76ZM130 480C140 482 152 490 150 498H104V478H124Z" fill={c.gold} {...pen} />
      <path d="M62 152C78 138 122 138 138 152L156 404C130 418 70 418 44 404Z" fill={c.paper} {...pen} />
      <path d="M100 150V410" {...pen} strokeWidth="1.6" />
      {[176, 204, 232, 260, 288].map((y) => (
        <circle key={y} cx="107" cy={y} r="3.4" fill={c.gold} stroke={c.line} strokeWidth="1" />
      ))}
      <path d="M46 386C76 400 124 400 154 386" fill="none" stroke={c.gold} strokeWidth="5" />
      <path d="M90 118H110V148L100 158L90 148Z" fill={c.dusk} />
      <path d="M82 142C90 154 96 158 100 160C104 158 110 154 118 142L124 150L104 172H96L76 150Z" fill={c.gold} {...pen} strokeWidth="1.6" />
      <path d="M100 32C74 32 68 56 69 80C70 106 84 124 100 124C116 124 130 106 131 80C132 56 126 32 100 32Z" fill={c.dusk} {...pen} />
      <path d="M69 84C70 110 84 126 100 126C116 126 130 110 131 84C126 98 118 102 110 100C104 97 96 97 90 100C82 102 74 98 69 84Z" fill={c.hair} />
      <path d="M94 108Q100 112 106 108" stroke={c.peach} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <g fill="none" stroke={c.line} strokeWidth="2.2" strokeLinecap="round">
        <path d="M83 78Q89 84 95 78M105 78Q111 84 117 78" />
      </g>
      <path d="M62 62C56 34 74 8 104 8C132 8 146 32 138 62C116 50 84 50 62 62Z" fill={c.gold} {...pen} />
      <path d="M62 60C80 34 108 22 134 28M66 46C82 26 104 16 126 16M72 58C94 42 120 40 139 48" fill="none" stroke={c.coral} strokeWidth="3" />
      <path d="M136 52C158 62 164 92 158 124C150 118 146 108 146 96C142 82 138 72 130 62Z" fill={c.gold} {...pen} />
      <path d="M100 26C92 6 98 -14 110 -22C112 -4 112 12 104 26Z" fill={c.teal} {...pen} strokeWidth="1.6" />
      <circle cx="102" cy="30" r="6" fill={c.deep} stroke={c.line} strokeWidth="1.4" />
      <path d="M126 146C138 150 142 156 144 170L160 330L130 334L112 158Z" fill={c.teal} {...pen} />
      <path d="M136 312L158 310" stroke={c.gold} strokeWidth="5" />
      <path d="M66 160C48 196 50 220 74 232" fill="none" stroke={c.line} strokeWidth="26" strokeLinecap="round" />
      <path d="M66 160C48 196 50 220 74 232" fill="none" stroke={c.paper} strokeWidth="22" strokeLinecap="round" />
      <circle cx="82" cy="233" r="11" fill={c.dusk} {...pen} />
      <path d="M140 164C152 204 150 226 124 236" fill="none" stroke={c.line} strokeWidth="26" strokeLinecap="round" />
      <path d="M140 164C152 204 150 226 124 236" fill="none" stroke={c.paper} strokeWidth="22" strokeLinecap="round" />
      <circle cx="117" cy="237" r="11" fill={c.dusk} {...pen} />
    </g>
  );
}

/** A film reel. The engine turns it. */
const Reel = ({ x, y, r, part = "reel" }: { x: number; y: number; r: number; part?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={c.butter} {...pen} />
    <circle r={r * 0.9} fill="none" stroke={c.wine} strokeWidth="1.4" />
    <g data-p={part}>
      {[0, 72, 144, 216, 288].map((a) => {
        const [px, py] = polar(r * 0.54, a);
        return <circle key={a} cx={px} cy={py} r={f1(r * 0.22)} fill={c.paper} {...pen} strokeWidth="1.6" />;
      })}
      <circle r={r * 0.14} fill={c.wine} />
    </g>
  </g>
);

/** The camera that films it all, dressed for the wedding. 320 by 520, looking left. */
export function Camera() {
  return (
    <g>
      <path d="M170 292L96 514M176 292V516M182 292L262 512" fill="none" stroke={c.line} strokeWidth="13" strokeLinecap="round" />
      <path d="M170 292L96 514M176 292V516M182 292L262 512" fill="none" stroke={c.peach} strokeWidth="9" strokeLinecap="round" />
      <path d="M130 414H222" {...pen} strokeWidth="5" />
      <Reel x={122} y={62} r={56} />
      <Reel x={228} y={84} r={44} />
      <path d="M86 128H262Q276 128 276 142V262Q276 276 262 276H86Q72 276 72 262V142Q72 128 86 128Z" fill={c.deep} {...pen} strokeWidth="2.4" />
      <path d="M90 148H258V256H90Z" fill="none" stroke={c.butter} strokeWidth="2" />
      <path d="M174 176C188 160 212 168 206 188C202 204 186 212 174 224C162 212 146 204 142 188C136 168 160 160 174 176Z" fill={c.gold} {...pen} />
      <path d="M72 172H42V232H72Z" fill={c.teal} {...pen} />
      <path d="M42 160L8 146V258L42 244Z" fill={c.plum} {...pen} />
      <path d="M12 154V250" stroke={c.aqua} strokeWidth="4" />
      <path d="M276 180H302V214H276Z" fill={c.teal} {...pen} />
      <path d="M144 276H206V294H144Z" fill={c.gold} {...pen} />
      <Marigolds r={9} at={hang(78, 132, 268, 132, 13, 15)} />
      <Marigolds r={8} at={Array.from({ length: 4 }, (_, i) => [262 + i * 1.5, 152 + i * 15])} />
    </g>
  );
}

type Look = { dress: string; trim: string; skin?: string; hair?: string; man?: boolean };
/** A dancer, 160 wide and 330 tall, standing on y = 330. The arms and body are jointed. */
export function Dancer({ dress, trim, skin = c.skin, man }: Look) {
  const arm = (d: string) => (
    <>
      <path d={d} stroke={c.line} strokeWidth="17" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={man ? dress : skin} strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  return (
    <g>
      {man ? (
        <path d="M60 230L52 322H72L80 250L88 322H108L100 230Z" fill={c.paper} {...pen} />
      ) : (
        <path data-p="skirt" d="M62 168C44 220 20 280 8 320C50 334 110 334 152 320C140 280 116 220 98 168Z" fill={dress} {...pen} />
      )}
      {!man && <path d="M12 306C52 320 108 320 148 306L152 320C110 334 50 334 8 320Z" fill={trim} {...pen} strokeWidth="1.6" />}
      <g data-p="arm" data-side="-1">
        {arm("M58 112L30 78L44 34")}
        <circle cx="45" cy="28" r="8" fill={skin} {...pen} strokeWidth="1.6" />
      </g>
      <g data-p="arm" data-side="1">
        {arm("M102 112L132 84L120 36")}
        <circle cx="119" cy="30" r="8" fill={skin} {...pen} strokeWidth="1.6" />
      </g>
      <path d={man ? "M52 106C62 96 98 96 108 106L112 246H48Z" : "M54 108C64 98 96 98 106 108L100 172H60Z"} fill={man ? dress : trim} {...pen} />
      {man && <path d="M80 104V244M52 232H108" stroke={trim} strokeWidth="4" fill="none" />}
      <path d="M72 88H88V106H72Z" fill={skin} />
      <ellipse cx="80" cy="66" rx="23" ry="27" fill={skin} {...pen} />
      <path d={man ? "M57 62C54 38 66 30 80 30C96 30 106 40 103 62C94 50 70 48 57 62Z" : "M56 72C50 36 64 28 80 28C98 28 110 38 104 72C100 58 90 50 80 42C70 50 60 58 56 72Z"} fill={c.hair} />
      {!man && <circle cx="104" cy="46" r="13" fill={c.hair} />}
      {!man && <circle cx="107" cy="38" r="6" fill={c.gold} stroke={c.line} strokeWidth="1.2" />}
      <Face x={80} y={68} s={0.66} bindi={!man} />
    </g>
  );
}

/** Two people on a bench, seen from behind. `age` greys their hair. 220 by 190, sitting on y = 190. */
export function Bench({ age }: { age: 0 | 1 | 2 }) {
  const hair = [c.hair, "#5c4a55", "#cfc4c6"][age];
  return (
    <g>
      <path d="M76 66C56 70 50 92 50 140H104C104 92 98 70 76 66Z" fill={[c.coral, c.deep, c.wine][age]} {...pen} />
      <path d="M144 62C122 66 116 90 116 140H174C174 90 166 66 144 62Z" fill={[c.aqua, c.teal, c.plum][age]} {...pen} />
      <circle cx="80" cy="46" r="21" fill={hair} {...pen} />
      <circle cx="72" cy="58" r="11" fill={hair} {...pen} strokeWidth="1.6" />
      <circle cx="64" cy="53" r="5" fill={c.gold} stroke={c.line} strokeWidth="1.2" />
      <circle cx="139" cy="42" r="21" fill={hair} {...pen} />
      <path d="M126 56Q140 66 153 55V64H126Z" fill={c.skin} />
      <path d="M22 112H198V126H22ZM22 134H198V148H22Z" fill={c.peach} {...pen} />
      <path d="M40 104V188M180 104V188M34 160H186" {...pen} strokeWidth="6" fill="none" />
    </g>
  );
}

/** Round frame-edge arch with a scalloped lip, used for sets and the printed card. */
export const portal = (x: number, y: number, w: number, h: number) => {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
};

export const Wrap = ({ box, children, className = "", part }: { box: string; children: ReactNode; className?: string; part?: string }) => (
  <svg viewBox={box} fill="none" aria-hidden="true" data-p={part} className={`a-svg ${className}`}>
    {children}
  </svg>
);
