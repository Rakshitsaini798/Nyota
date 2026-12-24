import type { ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";
import { f1 } from "../geom";
import { Live } from "../Live";
import { Bride, c, Camera, Dancer, Groom, hang, Marigolds, pen, Wrap } from "./cast";
import { F } from "./flowers";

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

/** The arch printed on the card, which grows into the film's set. */
const Arch = () => (
  <Wrap box="0 0 440 600">
    <path d={`M8 594V220A212 212 0 0 1 432 220V594Z${foil(56, 58, 328, 536, 9)}Z`} fillRule="evenodd" fill={c.rose} />
    <path d={`M8 594V220A212 212 0 0 1 432 220V594${foil(56, 58, 328, 536, 9)}`} fill="none" {...pen} strokeWidth="2.4" />
    <path d="M22 594V220A198 198 0 0 1 418 220V594" fill="none" stroke={c.wine} strokeWidth="1.6" />
    <path d={foil(48, 48, 344, 546, 9)} fill="none" stroke={c.gold} strokeWidth="6" />
    {[
      [32, 330],
      [32, 420],
      [32, 510],
      [408, 330],
      [408, 420],
      [408, 510],
    ].map(([x, y]) => (
      <path key={`${x}${y}`} d={`M${x} ${y - 22}Q${x + 10} ${y - 8} ${x} ${y + 6}Q${x - 10} ${y - 8} ${x} ${y - 22}ZM${x} ${y + 6}V${y + 22}`} fill={c.deep} {...pen} strokeWidth="1.4" />
    ))}
    <path d="M0 560H60V600H0ZM380 560H440V600H380Z" fill={c.gold} {...pen} />
    <F k="leaf" x={196} y={22} r={42} turn={-76} />
    <F k="leaf" x={244} y={22} r={42} turn={76} />
    <F k="poppy-rosewood" x={220} y={22} r={34} />
  </Wrap>
);

const Garlands = () => (
  <Wrap box="0 0 780 230">
    <Marigolds r={10} at={hang(6, 6, 262, 6, 70, 21)} />
    <Marigolds r={10} at={hang(518, 6, 774, 6, 70, 21)} />
    <Marigolds r={10} at={hang(262, 6, 518, 6, 34, 18)} />
    {[8, 262, 518, 772].map((x, i) => (
      <g key={x}>
        <Marigolds r={9} at={Array.from({ length: i % 3 ? 4 : 5 }, (_, j) => [x, 16 + j * 17])} />
        <path d={`M${x} ${(i % 3 ? 4 : 5) * 17 + 14}l-9 15l9 17l9 -17Z`} fill={c.leaf} {...pen} strokeWidth="1.6" />
      </g>
    ))}
  </Wrap>
);

/** A painted palace flat, wheeled in from the side. */
function Wing() {
  const bay = (x: number, y: number, w: number, h: number, fill: string) => (
    <g key={`${x}${y}`}>
      <path d={`${foil(x, y, w, h, 7)}Z`} fill={fill} {...pen} />
      <path d={`M${x - 5} ${y + h}H${x + w + 5}`} {...pen} strokeWidth="4" />
    </g>
  );
  return (
    <Wrap box="0 0 380 560">
      <path d={`M12 92${Array.from({ length: 9 }, (_, i) => `V74A20 20 0 0 1 ${12 + (i + 1) * 40} 74V92`).join("")}V560H12Z`} fill={c.peach} {...pen} />
      <path d="M12 104H372M12 300H372M12 316H372" {...pen} />
      <path d="M12 104H372V120H12ZM12 300H372V316H12Z" fill={c.deep} {...pen} strokeWidth="1.6" />
      {[34, 116, 198, 280].map((x, i) => bay(x, 148, 66, 128, [c.aqua, c.butter, c.aqua, c.rose][i]))}
      {[40, 150, 260].map((x, i) => bay(x, 346, 88, 200, [c.teal, c.wine, c.teal][i]))}
      {[84, 194, 304].map((x) => (
        <g key={x}>
          <path d={`M${x} 346V392`} {...pen} strokeWidth="1.6" />
          <path d={`M${x - 12} 392H${x + 12}L${x + 16} 420L${x} 436L${x - 16} 420Z`} fill={c.gold} {...pen} strokeWidth="1.6" />
        </g>
      ))}
      <path d="M12 256H372V276H12Z" fill={c.paper} {...pen} strokeWidth="1.6" />
      <path d={Array.from({ length: 23 }, (_, i) => `M${20 + i * 15.6} 257L${28 + i * 15.6} 275`).join("")} {...pen} strokeWidth="1.2" />
    </Wrap>
  );
}

/** Marigolds in a brass pot. */
const Pot = () => (
  <Wrap box="0 0 150 230">
    <F k="leaf" x={74} y={140} r={62} turn={-48} />
    <F k="leaf" x={76} y={140} r={62} turn={50} />
    <F k="leaf" x={75} y={132} r={70} turn={2} />
    <F k="mari-marigold" x={48} y={76} r={32} />
    <F k="mari-terracotta" x={104} y={70} r={30} />
    <F k="mari-marigold" x={76} y={38} r={34} />
    <path d="M34 134H116L108 160C126 178 118 220 96 226H54C32 220 24 178 42 160Z" fill={c.gold} {...pen} />
    <path d="M38 176C62 188 88 188 112 176" {...pen} strokeWidth="1.6" fill="none" />
  </Wrap>
);

/** The lip of a little theatre. */
const Floor = () => (
  <Wrap box="0 0 1600 130">
    <path d="M0 22H1600V130H0Z" fill={c.wine} />
    <path d="M0 0H1600V26H0Z" fill={c.gold} {...pen} />
    <path d={`M0 26${"a25 25 0 0 0 50 0".repeat(32)}V26Z`} fill={c.deep} {...pen} />
  </Wrap>
);

const Head = ({ box, bg, children }: { box: string; bg: string; children: ReactNode }) => (
  <span className="a-head" style={{ background: bg }}>
    <svg viewBox={box} fill="none">
      {children}
    </svg>
  </span>
);
const brideHead = "42 2 116 122";
const groomHead = "40 -4 124 130";
const guest = "44 20 74 78";

/** A family chat of Nyota's own. The space for the film is kept clear by `slot`. */
function Phone({ slot }: { slot: ReactNode }) {
  return (
    <div className="a-phone">
      <div className="a-chat-top">
        <Head box={brideHead} bg={c.butter}>
          <Bride />
        </Head>
        <Head box={groomHead} bg={c.mint}>
          <Groom />
        </Head>
        <span>
          <b>The whole family</b>
          Sample chat
        </span>
      </div>
      <p className="a-say" data-say="0">
        Our invitation is here
      </p>
      <div className="a-say a-say-film" data-say="1">
        {slot}
        <span>Meera and Arjun, 20 February</span>
      </div>
      <p className="a-say a-reply" data-say="2">
        <Head box={guest} bg={c.lilac}>
          <Dancer dress={c.teal} trim={c.gold} />
        </Head>
        Play it again for Dadi
      </p>
      <p className="a-say a-reply" data-say="3">
        <Head box={guest} bg={c.butter}>
          <Dancer dress={c.gold} trim={c.deep} skin={c.dusk} man />
        </Head>
        We are coming
      </p>
      <div className="a-chat-write">
        <i />
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="19" fill={c.deep} />
          <path d="M20 29C10 21 11 13 16 13C18.5 13 20 15.5 20 17C20 15.5 21.5 13 24 13C29 13 30 21 20 29Z" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

const Landing = () => (
  <>
    <h3 className="display">
      Then it lands on <em>the family phone</em>
    </h3>
    <p>Share it on WhatsApp or Instagram. One tap, and your film plays.</p>
  </>
);

/** Where each piece stands in each scene. Placed by CSS, so phones have their own staging. */
const spots = ["card-0", "arch-0", "garland-0", "couple-0", "names-0", "date-0", "venue-0", "label-0", "frame-0", "arch-1", "garland-1", "couple-1", "names-1", "date-1", "venue-1", "label-1", "frame-1"];

/** The hero and the main scroll scene: a paper invitation becomes a film, then lands on a phone. */
export function Film() {
  return (
    <section className="a-film">
      <Live scene="a-film" className="a-stage" intro time={1.15}>
        <i data-l="disc" className="a-disc a-disc-rose" />
        <i data-l="disc" className="a-disc a-disc-gold" />
        {spots.map((s) => (
          <i key={s} data-spot={s} className={`a-spot s-${s}`} />
        ))}
        <div className="a-words" data-l="words">
          <h2 className="display a-title">
            <span>Your invitation,</span> <em>made into a film</em>
          </h2>
          <p className="a-lead">Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.</p>
          <div className="a-buttons">
            <a href="/create" className="a-btn">
              <Play />
              <span>Create your video</span>
            </a>
            <a href="/templates" className="a-link">
              Browse templates
            </a>
          </div>
        </div>
        <div className="a-talk" data-l="talk">
          <Landing />
        </div>
        <div aria-hidden="true" data-l="wing-l" className="a-wing a-wing-l">
          <Wing />
        </div>
        <div aria-hidden="true" data-l="wing-r" className="a-wing a-wing-r">
          <Wing />
        </div>
        <div aria-hidden="true" data-l="card" className="a-l a-card">
          <Wrap box="0 0 230 420">
            <path d="M3 3H227V417H3Z" fill={c.paper} {...pen} strokeWidth="1.6" />
            <path d="M13 13H217V407H13Z" fill="none" stroke={c.gold} strokeWidth="2.6" />
            <path d="M19 19H211V401H19Z" fill="none" stroke={c.deep} strokeWidth="1" />
            <path d="M115 28C107 34 107 42 115 50C123 42 123 34 115 28ZM86 40H102M128 40H144" fill={c.deep} stroke={c.deep} strokeWidth="1.4" />
          </Wrap>
          {["l", "r"].map((s) => (
            <span key={s} data-l={`flap-${s}`} className={`a-flap a-flap-${s}`}>
              <Wrap box="0 0 115 420">
                <path d="M2 2H113V418H2Z" fill={c.deep} {...pen} strokeWidth="1.6" />
                <path d="M11 11H113V409H11Z" fill="none" stroke={c.gold} strokeWidth="2.6" />
                <path d="M113 128A82 82 0 0 0 113 292" fill={c.wine} stroke={c.gold} strokeWidth="2.6" />
                {[60, 360].map((y) => (
                  <path key={y} d={`M56 ${y - 20}Q70 ${y} 56 ${y + 20}Q42 ${y} 56 ${y - 20}ZM36 ${y}Q56 ${y - 14} 76 ${y}Q56 ${y + 14} 36 ${y}Z`} fill={c.gold} />
                ))}
              </Wrap>
            </span>
          ))}
        </div>
        <div aria-hidden="true" data-l="arch" className="a-l a-arch">
          <Arch />
        </div>
        <div aria-hidden="true" data-l="garland" className="a-l a-garland">
          <Garlands />
        </div>
        <div aria-hidden="true" data-l="floor" className="a-floor">
          <Floor />
        </div>
        <div aria-hidden="true" data-l="pot" className="a-pot">
          <Pot />
        </div>
        <div aria-hidden="true" data-l="camera" className="a-camera">
          <Wrap box="0 -4 320 524">
            <Camera />
          </Wrap>
        </div>
        <div aria-hidden="true" data-l="couple" className="a-l a-couple">
          <Wrap box="0 -30 370 534">
            <Bride />
            <g transform="translate(170 0)">
              <Groom />
            </g>
          </Wrap>
        </div>
        <p data-l="names" className="a-l a-bit a-bit-names display">
          Meera <i>&</i> Arjun
        </p>
        <p data-l="date" className="a-l a-bit a-bit-date">
          Saturday, 20 February 2027
        </p>
        <p data-l="venue" className="a-l a-bit a-bit-venue">
          Gulmohar Garden, Pune
        </p>
        <p data-l="label" className="a-l a-bit a-bit-label">
          Sample details
        </p>
        <div aria-hidden="true" data-l="phone" className="a-phone-box">
          <Wrap box="0 0 420 200" className="a-ringing">
            {["M16 64Q-4 100 16 136", "M-8 44Q-38 100 -8 156", "M404 64Q424 100 404 136", "M428 44Q458 100 428 156"].map((d) => (
              <path key={d} data-p="ringing" pathLength={1} strokeDasharray="1 1" d={d} stroke={c.wine} strokeWidth="5" strokeLinecap="round" />
            ))}
          </Wrap>
          <Phone slot={<i data-spot="frame-2" className="a-hold" />} />
        </div>
        <div data-l="frame" className="a-l a-frame">
          <div className="a-slot">
            <VideoSlot video={videos.hero} label="Hero video" />
          </div>
          <div aria-hidden="true" data-l="bar" className="a-player">
            <Play />
            <span>
              <i data-l="fill" />
              {[0.22, 0.5, 0.78].map((x) => (
                <b key={x} data-l="tick" data-at={x} style={{ left: `${x * 100}%` }} />
              ))}
              <i data-l="knob" />
            </span>
          </div>
        </div>
      </Live>
      {/* Shown only when the visitor has asked for less motion */}
      <div className="a-still">
        <Phone slot={<VideoSlot video={videos.hero} label="Hero video" />} />
        <div className="a-talk">
          <Landing />
        </div>
      </div>
    </section>
  );
}

/** The play mark used by every scene. It turns into two bars while a scene plays. */
export const Play = () => (
  <svg className="a-play" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="currentColor" />
    <path className="a-play-go" d="M19 14.5L35 24L19 33.5Z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path className="a-play-on" d="M18 16V32M30 16V32" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
  </svg>
);
