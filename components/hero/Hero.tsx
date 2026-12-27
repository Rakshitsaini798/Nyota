import Link from "next/link";
import { choosing } from "@/components/create/steps";
import { OwnButton } from "@/components/header/OwnButton";
import { VideoSlot } from "@/components/VideoSlot";
import { sample } from "@/content/sample";
import { videos } from "@/content/videos";
import { Art, Bride, c, Feather, foil, Groom, hang, Marigolds, pen, Play } from "../art";
import { Flower } from "./Flower";
import { HeroLife } from "./HeroLife";
import "./hero.css";

/** The arch printed on the card, behind the couple. */
const Arch = () => (
  <Art box="0 0 440 600">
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
  </Art>
);

/** Each hanging end is a picture of its own over the strings, so that it can swing from where it is tied. */
const Garlands = () => (
  <>
    <Art box="0 0 780 230" className="h-strings">
      <Marigolds r={10} at={hang(6, 6, 262, 6, 70, 21)} />
      <Marigolds r={10} at={hang(518, 6, 774, 6, 70, 21)} />
      <Marigolds r={10} at={hang(262, 6, 518, 6, 34, 18)} />
    </Art>
    {[8, 262, 518, 772].map((x, i) => (
      <Art key={x} box="0 0 780 230" className="h-end">
        <Marigolds r={9} at={Array.from({ length: i % 3 ? 4 : 5 }, (_, j) => [x, 16 + j * 17])} />
        <path d={`M${x} ${(i % 3 ? 4 : 5) * 17 + 14}l-9 15l9 17l9 -17Z`} fill={c.leaf} {...pen} strokeWidth="1.6" />
      </Art>
    ))}
  </>
);

/**
 * A paper invitation opens into a film. Every position is in hero.css, and so is all of the movement:
 * the opening, once per visit, and what stays gently alive after it. HeroLife starts, pauses and tilts it.
 */
export function Hero() {
  return (
    <section className="hero">
      <div className="h-words">
        <h1 className="display h-title">
          <span>Your invitation,</span> <em>made into a film</em>
        </h1>
        <p className="h-lead">Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.</p>
        <div className="h-buttons">
          <OwnButton>
            <Link href={choosing.begin} className="btn-play">
              <Play />
              <span>Create your video</span>
            </Link>
          </OwnButton>
          <Link href="/templates" className="link">
            <b>
              Browse<span> templates</span>
            </b>
          </Link>
        </div>
      </div>
      <div className="h-scene">
        <i className="h-disc" />
        <div className="h-paper">
          <div aria-hidden="true" className="h-l h-card">
            <Art box="0 0 230 420">
              <path d="M3 3H227V417H3Z" fill={c.paper} {...pen} strokeWidth="1.6" />
              <path d="M13 13H217V407H13Z" fill="none" stroke={c.gold} strokeWidth="2.6" />
              <path d="M19 19H211V401H19Z" fill="none" stroke={c.deep} strokeWidth="1" />
              <path d="M115 28C107 34 107 42 115 50C123 42 123 34 115 28ZM86 40H102M128 40H144" fill={c.deep} stroke={c.deep} strokeWidth="1.4" />
            </Art>
          </div>
          {/* The two doors stand apart from the card: closed, they lie over everything printed on it */}
          {["l", "r"].map((s) => (
            <div key={s} aria-hidden="true" className={`h-l h-card h-door-${s}`}>
              <span className={`h-flap h-flap-${s}`}>
                <Art box="0 0 115 420">
                  <path d="M2 2H113V418H2Z" fill={c.deep} {...pen} strokeWidth="1.6" />
                  <path d="M11 11H113V409H11Z" fill="none" stroke={c.gold} strokeWidth="2.6" />
                  <path d="M113 128A82 82 0 0 0 113 292" fill={c.wine} stroke={c.gold} strokeWidth="2.6" />
                  {[60, 360].map((y) => (
                    <path key={y} d={`M56 ${y - 20}Q70 ${y} 56 ${y + 20}Q42 ${y} 56 ${y - 20}ZM36 ${y}Q56 ${y - 14} 76 ${y}Q56 ${y + 14} 36 ${y}Z`} fill={c.gold} />
                  ))}
                </Art>
              </span>
            </div>
          ))}
          <div aria-hidden="true" className="h-l h-arch">
            <Arch />
            <Art box="0 0 440 600" className="h-flower">
              <Flower />
            </Art>
          </div>
          <div aria-hidden="true" className="h-l h-garland">
            <Garlands />
          </div>
          <div aria-hidden="true" className="h-l h-couple">
            <Art box="0 -30 370 534">
              <Bride />
              <g transform="translate(170 0)">
                <Groom feather={false} />
              </g>
            </Art>
            <Art box="0 -30 370 534" className="h-feather">
              <g transform="translate(170 0)">
                <Feather />
              </g>
            </Art>
          </div>
          <p className="h-l h-names display">
            {sample.names[0]} <i>&</i> {sample.names[1]}
          </p>
          <p className="h-l h-date">{`${sample.day}, ${sample.date}`}</p>
          <p className="h-l h-venue">{`${sample.venue}, ${sample.city}`}</p>
          <p className="h-l h-label">Sample details</p>
        </div>
        <div className="h-film">
          <div className="h-l h-frame">
            <div className="h-float">
              <div className="h-slot">
                <VideoSlot video={videos.hero} label="Hero video" />
              </div>
              <div aria-hidden="true" className="h-player">
                <Play />
                <span>
                  <i className="h-run" />
                  {[22, 50, 78].map((x) => (
                    <b key={x} style={{ left: `${x}%` }} />
                  ))}
                  <i className="h-dot" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HeroLife />
    </section>
  );
}
