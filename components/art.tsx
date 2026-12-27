/**
 * The artwork shared by the hero and the sections below it: flat, warm colour
 * with one fine dark line.
 */
import type { ReactNode } from "react";

export const c = {
  line: "#4a2438",
  paper: "#fffaf4",
  blush: "#fdf0ec",
  soft: "#f9c4c3",
  rose: "#f4a9ad",
  deep: "#d4516a",
  wine: "#8e3b4e",
  gold: "#f6b63a",
  butter: "#fee3a6",
  turmeric: "#fbd27a",
  teal: "#17707a",
  leaf: "#6f9f5e",
  coral: "#e6754d",
  peach: "#fbc9a8",
  skin: "#cf9169",
  dusk: "#a96846",
  hair: "#33202c",
  night: "#331829",
} as const;

export const pen = { stroke: c.line, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const f1 = (n: number) => Math.round(n * 10) / 10;

export const Art = ({ box, children, className = "" }: { box: string; children: ReactNode; className?: string }) => (
  <svg viewBox={box} fill="none" aria-hidden="true" className={`art ${className}`}>
    {children}
  </svg>
);

/** The play mark on the buttons and under the hero video. */
export const Play = () => (
  <svg className="play" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="currentColor" />
    <path d="M19 14.5L35 24L19 33.5Z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

/** An arch with a soft lobed lip. */
export function foil(x: number, y: number, w: number, h: number, n = 9) {
  const r = w / 2;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (Math.PI * i) / n;
    return [x + r + r * Math.cos(a), y + r - r * Math.sin(a)];
  });
  const k = f1(((Math.PI * r) / n) * 0.56);
  return `M${x} ${y + h}V${f1(y + r)}${pts
    .slice(1)
    .map(([px, py]) => `A${k} ${k} 0 0 1 ${f1(px)} ${f1(py)}`)
    .join("")}V${y + h}`;
}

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

/** The feather on the turban, and the jewel that holds it at 102, 30. */
export const Feather = () => (
  <>
    <path d="M100 26C92 6 98 -14 110 -22C112 -4 112 12 104 26Z" fill={c.teal} {...pen} strokeWidth="1.6" />
    <circle cx="102" cy="30" r="6" fill={c.deep} stroke={c.line} strokeWidth="1.4" />
  </>
);

/** The groom, the same height, with his marigold turban. The hero draws the feather by itself, so that it can move. */
export function Groom({ feather = true }: { feather?: boolean }) {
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
      {feather && <Feather />}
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
