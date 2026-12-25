/**
 * One small picture for each occasion. In each, a single part can move: it is
 * marked with a class ending in "-move", and home.css says how far.
 */
import { Art, Bride, c, foil, Groom, hang, Marigolds, pen } from "../art";

/* The couple lean a little closer */
export const Weddings = () => (
  <svg viewBox="0 0 740 760" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
    <path d="M0 0H740V760H0Z" fill={c.deep} />
    <path d="M26 800V26H760" stroke={c.gold} strokeWidth="5" />
    <path d={`${foil(62, 84, 616, 720, 11)}Z`} fill={c.paper} {...pen} strokeWidth="3" />
    <path d={foil(78, 102, 584, 720, 11)} stroke={c.gold} strokeWidth="5" />
    <g transform="translate(17 336) scale(2.3)">
      <g className="bride-move">
        <Bride />
      </g>
    </g>
    <g transform="translate(272 336) scale(2.3)">
      <g className="groom-move">
        <Groom />
      </g>
    </g>
  </svg>
);

/* Two rings move together until they link */
export function Engagements() {
  const ring = (
    <>
      <circle r="62" stroke={c.line} strokeWidth="19" />
      <circle r="62" stroke={c.gold} strokeWidth="15" />
    </>
  );
  return (
    <Art box="0 0 400 400">
      <circle cx="200" cy="200" r="200" fill={c.soft} />
      <g className="ring-a-move">
        <g transform="translate(125 222)">{ring}</g>
      </g>
      <g className="ring-b-move">
        <g transform="translate(275 222)">
          {ring}
          <path d="M-27 -92L-15 -108H15L27 -92L0 -62Z" fill={c.paper} {...pen} />
          <path d="M-27 -92H27M-15 -108L-7 -92L0 -62L7 -92L15 -108" {...pen} strokeWidth="1.4" />
        </g>
      </g>
      {/* The near side of the first ring passes over the second */}
      <g className="ring-a-move">
        <g transform="translate(125 222)">
          <path d="M20 -58.7A62 62 0 0 1 61 -11" stroke={c.line} strokeWidth="19" />
          <path d="M16 -59.9A62 62 0 0 1 61.8 -5" stroke={c.gold} strokeWidth="15" />
        </g>
      </g>
    </Art>
  );
}

/* The candle lights */
export const Birthdays = () => (
  <Art box="0 0 260 330">
    <g className="flame-move">
      <path d="M130 84C112 72 116 48 131 26C146 48 148 72 130 84Z" fill={c.gold} {...pen} />
    </g>
    <path d="M130 92V84" {...pen} />
    <path d="M122 92H138V152H122Z" fill={c.paper} {...pen} />
    <path d="M122 112L138 100M122 132L138 120M122 150L138 140" stroke={c.deep} strokeWidth="4" />
    <path d="M122 92H138V152H122Z" {...pen} />
    <path d="M72 152H188V214H72Z" fill={c.deep} {...pen} />
    <path d="M72 152H188V170a14.5 14 0 0 1 -29 0a14.5 20 0 0 1 -29 0a14.5 14 0 0 1 -29 0a14.5 20 0 0 1 -29 0Z" fill={c.paper} {...pen} />
    <path d="M40 214H220V286H40Z" fill={c.rose} {...pen} />
    <path d="M40 270H220" stroke={c.gold} strokeWidth="5" />
    <path d="M40 214H220V286H40Z" {...pen} />
    <path d="M14 286H246C244 300 230 306 212 306H48C30 306 16 300 14 286Z" fill={c.wine} {...pen} />
  </Art>
);

/* The stick comes down on the dhol */
export function Parties() {
  const n = 7;
  const ropes = Array.from({ length: n }, (_, i) => {
    const y = 132 + i * 26;
    return `M150 ${y}L450 ${y + 13}M150 ${y + 26}L450 ${y + 13}`;
  }).join("");
  return (
    <svg viewBox="0 0 600 400" fill="none" aria-hidden="true">
      <path d="M0 0H600V400H0Z" fill={c.wine} />
      <g transform="rotate(-7 300 222)">
        <path d="M150 122C230 92 370 92 450 122V322C370 352 230 352 150 322Z" fill={c.deep} {...pen} strokeWidth="2.6" />
        <path d={ropes} stroke={c.butter} strokeWidth="3" />
        <path d="M150 122C230 92 370 92 450 122V322C370 352 230 352 150 322Z" {...pen} strokeWidth="2.6" />
        <ellipse cx="150" cy="222" rx="30" ry="102" fill={c.gold} {...pen} strokeWidth="2.6" />
        <ellipse cx="150" cy="222" rx="18" ry="80" fill={c.paper} {...pen} />
        <ellipse cx="450" cy="222" rx="30" ry="102" fill={c.gold} {...pen} strokeWidth="2.6" />
        <ellipse cx="450" cy="222" rx="18" ry="80" fill={c.paper} {...pen} />
      </g>
      <g className="stick-move">
        <path d="M640 76L506 180Q490 193 472 194" stroke={c.line} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M640 76L506 180Q490 193 472 194" stroke={c.gold} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* The doors open a little */
export function Housewarmings() {
  const leaf = (side: -1 | 1) => (
    <g className={side < 0 ? "door-l-move" : "door-r-move"}>
      <path d={side < 0 ? "M80 420V180A80 80 0 0 1 160 100V420Z" : "M240 420V180A80 80 0 0 0 160 100V420Z"} fill={c.wine} {...pen} />
      <path d={side < 0 ? "M94 406V292H146V406ZM94 274V186Q100 142 146 120V274Z" : "M226 406V292H174V406ZM226 274V186Q220 142 174 120V274Z"} stroke={c.rose} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx={160 + side * 12} cy="284" r="5" fill={c.gold} />
    </g>
  );
  return (
    <Art box="0 0 320 460">
      <path d={`M22 420V160A138 138 0 0 1 298 160V420Z`} fill={c.rose} {...pen} strokeWidth="2.4" />
      <path d={`${foil(66, 82, 188, 338, 9)}Z`} fill={c.butter} stroke={c.gold} strokeWidth="6" />
      {leaf(-1)}
      {leaf(1)}
      <Marigolds r={9} at={hang(56, 104, 160, 74, 26, 9)} />
      <Marigolds r={9} at={hang(160, 74, 264, 104, 26, 9).slice(1)} />
      {[56, 160, 264].map((x, i) => (
        <path key={x} d={`M${x} ${i % 2 ? 84 : 114}q-10 18 0 32q10 -14 0 -32Z`} fill={c.leaf} {...pen} strokeWidth="1.4" />
      ))}
      <path d="M4 420H316V440H4Z" fill={c.gold} {...pen} />
    </Art>
  );
}

/* The jhula swings a little */
export function Anniversaries() {
  const rope = (x: number) => Array.from({ length: 11 }, (_, i): [number, number] => [x, 8 + i * 23]);
  return (
    <svg viewBox="0 0 360 420" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
      <path d="M0 0H360V420H0Z" fill={c.blush} />
      <g className="swing-move">
        <path d="M70 -20V304M290 -20V304" {...pen} strokeWidth="3" />
        {[70, 290].map((x) => (
          <Marigolds key={x} r={9} at={rope(x)} />
        ))}
        <path d="M92 196H268Q276 196 276 204V286H84V204Q84 196 92 196Z" fill={c.wine} {...pen} />
        <path d="M96 208H264V286H96Z" stroke={c.gold} strokeWidth="2.6" />
        {([[104, c.soft], [186, c.deep]] as const).map(([x, fill]) => (
          <path key={x} d={`M${x + 4} 222Q${x + 35} 214 ${x + 66} 222Q${x + 74} 254 ${x + 66} 286H${x + 4}Q${x - 4} 254 ${x + 4} 222Z`} fill={fill} {...pen} />
        ))}
        <path d="M50 286H310V306H50Z" fill={c.gold} {...pen} />
      </g>
    </svg>
  );
}
