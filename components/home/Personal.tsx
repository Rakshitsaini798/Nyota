import type { CSSProperties } from "react";
import { c, foil, hang, Marigolds, pen } from "@/components/art";
import { VideoSlot } from "@/components/VideoSlot";
import { sample } from "@/content/sample";
import { videos } from "@/content/videos";

const Details = () => (
  <div className="own-details">
    <p className="display">
      <span>{sample.names[0]}</span> <i>&</i> <span>{sample.names[1]}</span>
    </p>
    <p>
      <span>{sample.day},</span> <span>{sample.date}</span>
    </p>
    <p>
      <span>{sample.venue},</span> <span>{sample.city}</span>
    </p>
  </div>
);

/** The same three lines, once on paper and once under the video. */
export function Personal() {
  return (
    <section className="own" aria-labelledby="own-h">
      <div className="own-words">
        <h2 id="own-h" className="display">
          Your details, <em>in your film</em>
        </h2>
        <p>The names, date and venue on your invitation are the ones your guests see in the video.</p>
        <p className="own-label">Sample details</p>
      </div>
      <div className="own-pair">
        <div className="own-paper" data-rise="">
          {/* The legs run on, so the arch reaches the foot of the card at any height */}
          <svg className="own-arch" viewBox="0 0 300 1200" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
            <path d="M4 1300V150A146 146 0 0 1 296 150V1300Z" fill={c.rose} {...pen} />
            <path d="M14 1300V150A136 136 0 0 1 286 150V1300" stroke={c.wine} strokeWidth="1.2" />
            <path d={`${foil(28, 30, 244, 1270, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="4.5" />
            <Marigolds r={7} at={hang(17, 112, 283, 112, 42, 23)} />
          </svg>
          <svg className="own-line" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="100%" height="100%" pathLength="1" />
          </svg>
          <Details />
        </div>
        <div className="own-film" data-rise="" style={{ "--i": 1 } as CSSProperties}>
          <VideoSlot video={videos.personalise} label="Personalised video" />
          <Details />
        </div>
      </div>
    </section>
  );
}
