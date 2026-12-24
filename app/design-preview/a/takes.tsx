/** Six little films. Each has its own shape and its own piece of film craft. */
import type { ReactNode } from "react";
import { f1, polar, rng } from "../geom";
import { Bench, Bride, c, Dancer, Groom, hang, Marigolds, pen } from "./cast";
import { foil, Play } from "./Film";
import { F } from "./flowers";

function Take({ box, tone, children, behind, wave = 0 }: { box: [number, number]; tone: string; children: ReactNode; behind?: ReactNode; wave?: number }) {
  return (
    <span className="a-take" data-p="take" style={{ aspectRatio: box.join(" / "), color: tone }}>
      {behind}
      <span className="a-shot" data-cut="">
        <svg viewBox={`0 0 ${box.join(" ")}`} preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
          {children}
        </svg>
      </span>
      <canvas data-p="fx" aria-hidden="true" className="a-fx" />
      <span className="a-scrub" aria-hidden="true">
        <Play />
        {wave ? (
          <svg viewBox={`0 0 ${wave * 10} 60`} preserveAspectRatio="none" className="a-wave">
            {Array.from({ length: wave }, (_, i) => (
              <rect key={i} data-p="bar" x={i * 10 + 2} y="0" width="6" height="60" rx="3" fill="currentColor" />
            ))}
          </svg>
        ) : (
          <span className="a-run">
            <i data-p="run" />
            <i data-p="knob" />
          </span>
        )}
      </span>
    </span>
  );
}

const onion = (x: number, y: number, w: number) =>
  `M${f1(x)} ${y}C${f1(x - w * 0.16)} ${f1(y - w * 0.36)} ${f1(x + w * 0.2)} ${f1(y - w * 0.66)} ${f1(x + w / 2)} ${f1(y - w * 1.02)}C${f1(x + w * 0.8)} ${f1(y - w * 0.66)} ${f1(x + w * 1.16)} ${f1(y - w * 0.36)} ${f1(x + w)} ${y}Z`;

/* Weddings: the camera pushes in through a curtain of marigolds */
export function Weddings() {
  const strings = (side: 1 | -1) =>
    Array.from({ length: 8 }, (_, i) => {
      const x = side < 0 ? 18 + i * 52 : 1222 - i * 52;
      const n = 18 - Math.round(Math.pow(i / 7, 1.4) * 11) + (i % 2);
      return (
        <g key={i} data-p="string" data-x={x} data-side={side} data-i={i} transform={`translate(${x} -14)`}>
          <Marigolds r={14} at={Array.from({ length: n }, (_, j) => [0, 12 + j * 26])} />
          <path d={`M0 ${n * 26 + 8}l-13 20l13 24l13 -24Z`} fill={c.leaf} {...pen} />
        </g>
      );
    });
  return (
    <Take box={[1240, 680]} tone={c.wine}>
      <path d="M0 0H1240V680H0Z" fill={c.butter} />
      <circle cx="884" cy="214" r="118" fill={c.gold} />
      <circle cx="884" cy="214" r="140" stroke={c.gold} strokeWidth="3" />
      <g data-p="far">
        <path d={`${onion(120, 360, 120)}${onion(300, 392, 76)}${onion(930, 372, 104)}${onion(1090, 398, 74)}`} fill={c.coral} {...pen} />
        <path d="M-60 398H64V360H296V392H420V430H860V404H900V372H1060V398H1300V600H-60Z" fill={c.rose} {...pen} />
        {[92, 150, 208, 942, 1000].map((x) => (
          <path key={x} d={`${foil(x, 396, 38, 74, 5)}Z`} fill={c.deep} {...pen} strokeWidth="1.6" />
        ))}
      </g>
      <g data-p="mid">
        {[
          [30, 520, 88],
          [250, 530, 66],
          [1010, 524, 80],
          [1196, 520, 96],
        ].map(([x, y, r]) => (
          <g key={x}>
            <path d={`M${x} ${y - 20}V600`} {...pen} strokeWidth="9" />
            <circle cx={x} cy={y - r * 0.8} r={r} fill={c.leaf} {...pen} />
            <path d={`M${x - r * 0.5} ${y - r * 0.7}q${r * 0.25} ${-r * 0.4} ${r * 0.5} 0q${r * 0.25} ${-r * 0.4} ${r * 0.5} 0`} {...pen} strokeWidth="1.6" />
          </g>
        ))}
        <path d="M-60 560H1300V720H-60Z" fill={c.spring} {...pen} />
        <path d="M520 560H724L860 720H384Z" fill={c.deep} {...pen} />
        <path d="M540 560L424 720M704 560L820 720" stroke={c.gold} strokeWidth="6" />
      </g>
      <g data-p="stage">
        {[418, 802].map((x) => (
          <g key={x}>
            <path d={`M${x} 214H${x + 26}V566H${x}Z`} fill={c.paper} {...pen} />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M${x} ${246 + i * 36}L${x + 26} ${228 + i * 36}`} stroke={c.deep} strokeWidth="7" />
            ))}
            <path d={`M${x} 214H${x + 26}V566H${x}ZM${x - 10} 552H${x + 36}V570H${x - 10}Z`} {...pen} />
          </g>
        ))}
        <path d="M386 206C430 120 540 96 624 62C708 96 818 120 862 206Z" fill={c.wine} {...pen} />
        <path d="M624 62V206M520 100C500 130 490 170 488 206M728 100C748 130 758 170 760 206" {...pen} stroke={c.gold} strokeWidth="3" />
        <path d={`M386 204H862V214${Array.from({ length: 14 }, () => "a17 17 0 0 1 -34 0").join("")}Z`} fill={c.gold} {...pen} />
        <circle cx="624" cy="52" r="13" fill={c.gold} {...pen} />
        <Marigolds r={9} at={hang(440, 232, 624, 232, 40, 14)} />
        <Marigolds r={9} at={hang(624, 232, 806, 232, 40, 14)} />
        <g transform="translate(506 292) scale(.55)">
          <Bride />
        </g>
        <g data-p="groom">
          <g transform="translate(630 292) scale(.55)">
            <Groom />
          </g>
        </g>
        <g data-p="varmala">
          <Marigolds r={7} at={Array.from({ length: 15 }, (_, i) => [-25 + (i / 14) * 50, 58 * Math.sin((i / 14) * Math.PI)])} />
        </g>
      </g>
      <g>{strings(-1)}</g>
      <g>{strings(1)}</g>
    </Take>
  );
}

/* Engagements: a lens of peacock feathers opens and the rings come into focus */
export function Engagements() {
  const ring = (gem: boolean) => (
    <>
      <circle r="62" stroke={c.line} strokeWidth="21" />
      <circle r="62" stroke={c.gold} strokeWidth="16" />
      <path d="M-48 -39A62 62 0 0 1 -14 -60" stroke={c.butter} strokeWidth="5" strokeLinecap="round" />
      {gem && (
        <g transform="translate(0 -78)">
          <path d="M-28 -20L-16 -36H16L28 -20L0 12Z" fill={c.paper} {...pen} />
          <path d="M-28 -20H28M-16 -36L-8 -20L0 12L8 -20L16 -36" {...pen} strokeWidth="1.4" />
        </g>
      )}
    </>
  );
  return (
    <Take box={[400, 700]} tone={c.teal}>
      <path d="M0 0H400V700H0Z" fill={c.mint} />
      {[
        [90, 170, 60, c.butter],
        [310, 210, 78, c.aqua],
        [80, 480, 84, c.aqua],
        [320, 500, 56, c.butter],
        [200, 100, 44, c.rose],
      ].map(([x, y, r, f], i) => (
        <circle key={i} data-p="bokeh" data-x={x} data-y={y} cx={x} cy={y} r={r} fill={f as string} opacity=".8" />
      ))}
      <g transform="translate(200 356)">
        <g transform="scale(1.36)">
        <g data-p="ghost" opacity=".35">
          <circle r="66" stroke={c.gold} strokeWidth="26" />
        </g>
        <g data-p="ghost" opacity=".35">
          <circle r="66" stroke={c.gold} strokeWidth="26" />
        </g>
        <g data-p="ring-a">{ring(false)}</g>
        <g data-p="ring-b">{ring(true)}</g>
        <g data-p="ring-over">
          <path d={`M${polar(62, -78).join(" ")}A62 62 0 0 1 ${polar(62, -14).join(" ")}`} stroke={c.line} strokeWidth="21" />
          <path d={`M${polar(62, -84).join(" ")}A62 62 0 0 1 ${polar(62, -8).join(" ")}`} stroke={c.gold} strokeWidth="16" />
        </g>
        <path data-p="glint" d="M0 -34C3 -7 7 -3 34 0C7 3 3 7 0 34C-3 7 -7 3 -34 0C-7 -3 -3 -7 0 -34Z" fill="#fff" stroke={c.gold} strokeWidth="2" strokeLinejoin="round" />
        </g>
        {Array.from({ length: 11 }, (_, i) => {
          const a = (i * 360) / 11;
          const [x, y] = polar(420, a);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a - 90)})`}>
              <g data-p="blade">
                <path d="M0 40C-96 -40 -104 -220 0 -346C104 -220 96 -40 0 40Z" fill={i % 2 ? c.teal : "#1f7f86"} {...pen} />
                <path d="M0 20V-300M0 -40L-52 -92M0 -40L52 -92M0 -92L-60 -150M0 -92L60 -150M0 -146L-56 -204M0 -146L56 -204" {...pen} stroke={c.aqua} strokeWidth="1.6" />
                <path d="M0 -206C-34 -222 -34 -276 0 -312C34 -276 34 -222 0 -206Z" fill={c.gold} {...pen} strokeWidth="1.6" />
                <path d="M0 -220C-20 -232 -20 -266 0 -288C20 -266 20 -232 0 -220Z" fill={c.plum} />
                <circle cy="-250" r="8" fill={c.aqua} />
              </g>
            </g>
          );
        })}
      </g>
    </Take>
  );
}

const Balloon = ({ fill, i }: { fill: string; i: number }) => (
  <g data-p="balloon" data-i={i}>
    <path d="M0 0C-62 -22 -66 -150 0 -154C66 -150 62 -22 0 0Z" fill={fill} {...pen} />
    <path d="M-7 0L0 -8L7 0L0 6Z" fill={fill} {...pen} strokeWidth="1.6" />
    <path d="M-30 -112C-28 -126 -20 -134 -10 -137" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </g>
);

/* Birthdays: a film countdown. The years roll from 1 to 18 to 80, and balloons lift the whole screen */
export function Birthdays() {
  const tier = (i: number, x: number, y: number, w: number, h: number, fill: string, trim: string) => (
    <g key={i} data-p="tier" data-i={i}>
      <path d={`M${x} ${y}H${x + w}V${y + h}H${x}Z`} fill={fill} {...pen} strokeWidth="2.6" />
      <path d={`M${x} ${y}H${x + w}V${y + 16}${Array.from({ length: Math.round(w / 32) }, (_, k) => `a16 ${k % 2 ? 22 : 13} 0 0 1 -32 0`).join("")}Z`} fill={trim} {...pen} strokeWidth="2.6" />
      <path d={Array.from({ length: Math.round(w / 32) }, (_, k) => `M${x + 16 + k * 32} ${y + h - 18}v.1`).join("")} stroke={trim} strokeWidth="10" strokeLinecap="round" />
    </g>
  );
  return (
    <Take
      box={[640, 640]}
      tone="#c27c0a"
      behind={
        <svg className="a-balloons" viewBox="0 0 640 420" fill="none" aria-hidden="true">
          {[
            [92, c.deep],
            [206, c.aqua],
            [322, c.coral],
            [440, c.lilac],
            [548, c.teal],
          ].map(([x, f], i) => (
            <g key={x} data-p="lift" data-x={x} data-i={i}>
              <path data-p="cord" {...pen} strokeWidth="2.4" />
              <Balloon fill={f as string} i={i} />
            </g>
          ))}
        </svg>
      }
    >
      <path d="M0 0H640V640H0Z" fill={c.gold} />
      <circle cx="320" cy="300" r="262" fill={c.butter} {...pen} strokeWidth="2.6" />
      <path data-p="sweep" fill="#fff" opacity=".85" />
      <circle cx="320" cy="300" r="262" {...pen} strokeWidth="2.6" />
      <circle cx="320" cy="300" r="238" {...pen} strokeWidth="2" />
      <path d="M0 300H640M320 0V640" {...pen} strokeWidth="1.6" opacity=".55" />
      <g data-p="cake">
        <path d="M168 556H472C470 572 440 580 320 580C200 580 170 572 168 556ZM296 580H344L356 616H284Z" fill={c.aqua} {...pen} strokeWidth="2.6" />
        {tier(0, 192, 452, 256, 104, c.deep, c.paper)}
        {tier(1, 224, 362, 192, 90, c.lilac, c.gold)}
        {tier(2, 256, 284, 128, 78, c.coral, c.butter)}
        <g data-p="top">
          {[-50, 50].map((x, i) => (
            <g key={x} transform={`translate(${320 + x} 0)`}>
              <path d="M-6 0V-62H6V0Z" fill={i ? c.teal : c.deep} {...pen} />
              <path d="M-6 -10L6 -22M-6 -30L6 -42M-6 -50L6 -60" stroke="#fff" strokeWidth="3.4" />
              <g data-p="flame" data-i={i}>
                <path d="M0 0C-15 -10 -12 -28 1 -46C14 -28 15 -10 0 0Z" transform="translate(0 -66)" fill={c.coral} {...pen} />
                <path d="M0 -2C-7 -8 -5 -16 0 -24C6 -16 7 -8 0 -2Z" transform="translate(0 -66)" fill={c.butter} />
              </g>
            </g>
          ))}
          {["1", "18", "80"].map((n) => (
            <text key={n} data-p="year" x="0" y="0" textAnchor="middle" className="a-year">
              {n}
            </text>
          ))}
        </g>
      </g>
    </Take>
  );
}

/* Parties: the lights cut to the beat, and the timeline becomes music */
export function Parties() {
  const cast: [number, number, number, Parameters<typeof Dancer>[0]][] = [
    [150, 156, 1, { dress: c.gold, trim: c.deep, skin: c.dusk, man: true }],
    [372, 128, 1.1, { dress: c.deep, trim: c.gold }],
    [610, 164, 0.98, { dress: c.aqua, trim: c.plum, man: true }],
    [842, 122, 1.12, { dress: c.teal, trim: c.coral, skin: c.dusk }],
    [1080, 158, 1, { dress: c.coral, trim: c.butter, man: true }],
    [1300, 130, 1.08, { dress: "#7a4a9a", trim: c.gold }],
  ];
  return (
    <Take box={[1600, 560]} tone={c.plum} wave={56}>
      <path d="M0 0H1600V560H0Z" fill="#ecd9f2" />
      <path data-p="night" d="M0 0H1600V560H0Z" fill="#3d1d4a" />
      <g data-p="far">
        <path d="M-40 420V300H120V240H260V300H420V200A60 60 0 0 1 540 200V300H760V262H930V300H1090V190H1250V300H1400V250H1520V300H1660V420Z" fill={c.lilac} {...pen} />
        <path data-p="night" d="M-40 420V300H120V240H260V300H420V200A60 60 0 0 1 540 200V300H760V262H930V300H1090V190H1250V300H1400V250H1520V300H1660V420Z" fill="#5d3170" />
      </g>
      <path d="M0 420H1600V560H0Z" fill={c.rose} {...pen} />
      {Array.from({ length: 20 }, (_, i) => {
        const r = i % 2;
        const k = Math.floor(i / 2);
        const [y1, y2] = r ? [482, 560] : [420, 482];
        const at = (x: number, y: number) => 800 + (x - 800) * (0.74 + ((y - 420) / 140) * 0.5);
        const x = -60 + k * 172 + (r ? 86 : 0);
        return <path key={i} data-p="tile" d={`M${f1(at(x, y1))} ${y1}H${f1(at(x + 86, y1))}L${f1(at(x + 86, y2))} ${y2}H${f1(at(x, y2))}Z`} fill={[c.gold, c.aqua, c.deep, c.butter, c.lilac][i % 5]} />;
      })}
      {[0, 1, 2].map((i) => (
        <path key={i} data-p="beam" d="M-16 0H16L190 620H-190Z" fill={[c.gold, "#ff8fb0", c.aqua][i]} />
      ))}
      {[
        [-20, 34, 560, 20, 64],
        [540, 20, 1080, 26, 80],
        [1060, 26, 1630, 30, 60],
      ].map(([x1, y1, x2, y2, s], k) => (
        <g key={k}>
          <path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + s * 2} ${x2} ${y2}`} {...pen} />
          {hang(x1, y1, x2, y2, s, 12)
            .slice(1, -1)
            .map(([x, y]) => (
              <g key={x} transform={`translate(${f1(x)} ${f1(y + 3)})`}>
                <circle data-p="shine" r="34" cy="16" fill={c.gold} opacity="0" />
                <path d="M-5 0H5V7C14 13 13 30 0 34C-13 30 -14 13 -5 7Z" fill={c.paper} {...pen} strokeWidth="1.6" />
                <path data-p="bulb" data-x={x} d="M-5 0H5V7C14 13 13 30 0 34C-13 30 -14 13 -5 7Z" fill={c.gold} {...pen} strokeWidth="1.6" />
              </g>
            ))}
        </g>
      ))}
      {cast.map(([x, y, s, look], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <g data-p="dancer" data-i={i}>
            <Dancer {...look} />
          </g>
        </g>
      ))}
    </Take>
  );
}

/* Housewarmings: a whole day in under a second, and the house wakes as the sun goes down */
export function Housewarmings() {
  const win = (x: number, y: number, w: number, h: number, i: number, who?: ReactNode) => {
    const d = `${foil(x, y, w, h, 5)}Z`;
    return (
      <g key={i}>
        <path d={d} fill={c.aqua} {...pen} />
        <g data-p="lit" data-i={i}>
          <path d={d} fill={c.gold} />
          {who}
        </g>
        <path d={`${d}M${x + w / 2} ${y + 10}V${y + h}M${x} ${y + h * 0.6}H${x + w}`} {...pen} />
        <path d={`M${x - 8} ${y + h}H${x + w + 8}V${y + h + 9}H${x - 8}Z`} fill={c.paper} {...pen} />
      </g>
    );
  };
  const head = (x: number, y: number, r: number) => <path d={`M${x - r * 1.5} ${y + r * 3.4}C${x - r * 1.4} ${y + r * 1.2} ${x + r * 1.4} ${y + r * 1.2} ${x + r * 1.5} ${y + r * 3.4}ZM${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`} fill={c.wine} />;
  return (
    <Take box={[480, 700]} tone={c.coral}>
      <path d="M0 0H480V700H0Z" fill="#cfeaf0" />
      <path data-p="noon" d="M0 0H480V700H0Z" fill={c.peach} />
      <path data-p="dusk" d="M0 0H480V700H0Z" fill="#6b3a78" />
      <g data-p="stars" fill={c.butter}>
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={(i * 137) % 470} cy={12 + ((i * 61) % 170)} r={i % 3 ? 2.4 : 3.6} />
        ))}
      </g>
      <g data-p="orbit">
        <g transform="translate(240 40)">
          <circle r="42" fill={c.gold} {...pen} />
          <circle r="56" stroke={c.gold} strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
        </g>
        <g transform="translate(240 1140)">
          <path d="M20 -39A44 44 0 1 0 20 39A39.5 39.5 0 0 1 20 -39Z" fill={c.butter} {...pen} transform="rotate(180)" />
        </g>
      </g>
      <path d="M0 610C120 580 360 580 480 610V700H0Z" fill={c.spring} {...pen} />
      <path d="M70 236H410V624H70Z" fill="#fff" {...pen} />
      <path d="M70 236H410V624H70Z" fill={c.peach} {...pen} />
      <path d="M52 196H428V240H52Z" fill={c.coral} {...pen} />
      <path d={`M52 198${Array.from({ length: 9 }, () => "v-14a21 21 0 0 1 41.8 0v14").join("")}Z`} fill={c.paper} {...pen} />
      <path d="M56 408H424V426H56Z" fill={c.coral} {...pen} />
      <path data-p="shade" d="M52 178H428V240H410V600Q450 604 480 612V700H0V612Q30 604 70 600V240H52Z" fill="#4f2950" />
      {win(104, 274, 74, 108, 0, head(141, 336, 15))}
      {win(203, 274, 74, 108, 1)}
      {win(302, 274, 74, 108, 2, <>{head(326, 344, 13)}{head(356, 352, 10)}</>)}
      <path d="M88 372H392V408H88Z" fill={c.paper} {...pen} />
      <path d={Array.from({ length: 21 }, (_, i) => `M${96 + i * 14.4} 372V408`).join("")} {...pen} strokeWidth="1.6" />
      <path d={`${foil(180, 454, 120, 170, 7)}Z`} fill={c.gold} {...pen} strokeWidth="2.6" />
      <g data-p="hall">
        <path d="M226 624C224 590 230 574 240 574C250 574 256 590 254 624Z" fill={c.deep} {...pen} strokeWidth="1.6" />
        <circle cx="240" cy="560" r="12" fill={c.hair} />
      </g>
      {([-1, 1] as const).map((s) => (
        <g key={s} data-p="door" data-side={s}>
          <path d={s < 0 ? "M180 624V514A60 60 0 0 1 240 454V624Z" : "M300 624V514A60 60 0 0 0 240 454V624Z"} fill={c.teal} {...pen} />
          <path d={s < 0 ? "M192 612V520Q196 486 230 472V612Z" : "M288 612V520Q284 486 250 472V612Z"} stroke={c.aqua} strokeWidth="2.4" />
          <circle cx={240 + s * 9} cy="556" r="4.4" fill={c.gold} />
        </g>
      ))}
      <Marigolds r={7} at={hang(176, 462, 304, 462, 12, 13)} />
      {[190, 210, 230, 250, 270, 290].map((x, i) => (
        <path key={x} d={`M${x} ${474 + (i % 2) * 5}q-8 14 0 26q8 -12 0 -26Z`} fill={c.leaf} {...pen} strokeWidth="1.4" />
      ))}
      {win(98, 478, 54, 84, 3)}
      {win(328, 478, 54, 84, 4, head(355, 534, 13))}
      <path d="M160 624H320V638H160ZM144 638H336V654H144Z" fill={c.paper} {...pen} />
      <path data-p="rangoli" pathLength={1} strokeDasharray="1 1" d="M240 662C190 662 176 676 176 680C176 688 200 696 240 696C280 696 304 688 304 680C304 676 290 662 240 662M196 680L240 666L284 680L240 692Z" stroke={c.deep} strokeWidth="4" strokeLinecap="round" />
      {[124, 356].map((x, i) => (
        <g key={x} transform={`translate(${x} 636)`}>
          <circle data-p="aura" r="30" cy="-16" fill={c.gold} />
          <path data-p="flame" data-i={i} d="M0 -2C-9 -9 -8 -20 1 -32C10 -20 10 -9 0 -2Z" fill={c.coral} {...pen} strokeWidth="1.6" />
          <path d="M-17 -3Q0 6 17 -3Q14 12 0 12Q-14 12 -17 -3Z" fill={c.deep} {...pen} strokeWidth="1.6" />
        </g>
      ))}
      <F k="leaf" x={48} y={624} r={56} turn={-22} />
      <F k="leaf" x={50} y={624} r={60} turn={20} />
      <path d="M26 618H74L68 654H32Z" fill={c.deep} {...pen} />
      <F k="leaf" x={432} y={624} r={56} turn={-20} />
      <F k="leaf" x={434} y={624} r={60} turn={24} />
      <path d="M410 618H458L452 654H416Z" fill={c.deep} {...pen} />
    </Take>
  );
}

/** Two trees that become one. `age` is how far they have grown. */
function Tree({ age }: { age: 0 | 1 | 2 }) {
  const q = rng(age + 5);
  const h = [120, 176, 184][age];
  const lean = [26, 20, 16][age];
  const wind = (s: number) => {
    let d = `M${s * lean} 0`;
    const turns = age + 1;
    for (let i = 0; i < turns; i++) {
      const y0 = -(h / turns) * i;
      const y1 = -(h / turns) * (i + 1);
      const a = (i % 2 ? -s : s) * lean;
      const b = age === 0 ? a * 0.5 : -a;
      d += `C${f1(a * 1.3)} ${f1(y0 - (h / turns) * 0.5)} ${f1(b * 1.3)} ${f1(y1 + (h / turns) * 0.5)} ${f1(b)} ${f1(y1)}`;
    }
    return d;
  };
  const crown = Array.from({ length: [7, 18, 38][age] }, () => {
    const [x, y] = polar(Math.sqrt(q()) * [44, 88, 116][age], q() * 360);
    return [x * 1.25, -h - [10, 30, 44][age] + y * 0.62, 11 + q() * [10, 17, 17][age], q()];
  });
  return (
    <g data-p="tree" data-i={age}>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={wind(s)} {...pen} strokeWidth={[9, 15, 21][age]} />
          <path d={wind(s)} stroke={s < 0 ? c.peach : c.coral} strokeWidth={[5, 11, 17][age]} strokeLinecap="round" />
        </g>
      ))}
      {crown.map(([x, y, r, k], i) => (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
          <g data-p="bloom" data-i={i}>
            <circle r={f1(r)} fill={[k < 0.6 ? c.leaf : c.spring, k < 0.5 ? c.leaf : k < 0.76 ? c.gold : c.spring, k < 0.42 ? c.deep : k < 0.8 ? c.rose : c.paper][age]} {...pen} />
            {age === 2 && k > 0.2 && <circle r={f1(r * 0.28)} fill={c.gold} />}
          </g>
        </g>
      ))}
    </g>
  );
}

/* Anniversaries: one reel of film, and a whole marriage runs through it */
export function Anniversaries() {
  const grounds = [
    [c.mint, c.spring],
    [c.butter, c.leaf],
    ["#fbd3d6", c.spring],
  ];
  return (
    <Take box={[1560, 520]} tone={c.leaf}>
      <path d="M-200 0H1800V520H-200Z" fill={c.plum} />
      <g data-p="reel-run">
        <path data-p="holes" d={Array.from({ length: 34 }, (_, i) => `M${-160 + i * 60} 18h30v26h-30ZM${-160 + i * 60} 476h30v26h-30Z`).join("")} fill={c.paper} />
        {([0, 1, 2] as const).map((i) => (
          <g key={i} transform={`translate(${28 + i * 508} 62)`}>
            <svg x="0" y="0" width="488" height="396" viewBox="0 0 488 396">
              <path d="M0 0H488V396H0Z" fill={grounds[i][0]} />
              <circle cx={[392, 96, 380][i]} cy="82" r="38" fill={i === 1 ? c.gold : i ? c.paper : c.butter} />
              <path d="M0 316C130 296 340 296 488 316V396H0Z" fill={grounds[i][1]} {...pen} />
              <g transform={`translate(${[330, 326, 310][i]} 326)`}>
                <Tree age={i} />
              </g>
              <g transform={`translate(${[44, 40, 36][i]} 188)`}>
                <Bench age={i} />
              </g>
              <path data-p="unlit" data-i={i} d="M0 0H488V396H0Z" fill="#fffaf4" />
            </svg>
            <path d="M0 0H488V396H0Z" {...pen} strokeWidth="3" />
          </g>
        ))}
      </g>
    </Take>
  );
}
