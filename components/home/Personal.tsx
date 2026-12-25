import { Art, c, foil, hang, Marigolds, pen } from "@/components/art";
import { VideoSlot } from "@/components/VideoSlot";
import { sample } from "@/content/sample";
import { videos } from "@/content/videos";

const Details = () => (
  <div className="own-details">
    <p className="display">
      {sample.names[0]} <i>&</i> {sample.names[1]}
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
        <div className="own-paper">
          <Art box="0 0 300 360">
            <path d="M44 360V166A106 106 0 0 1 256 166V360Z" fill={c.soft} />
            <path d={`${foil(66, 82, 168, 278, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="4" />
            <path d="M44 360V166A106 106 0 0 1 256 166V360Z" {...pen} />
            <Marigolds r={7} at={hang(58, 170, 242, 170, 34, 17)} />
          </Art>
          <Details />
        </div>
        <div className="own-film">
          <VideoSlot video={videos.personalise} label="Personalised video" />
          <Details />
        </div>
      </div>
    </section>
  );
}
