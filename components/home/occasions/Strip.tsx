import Image from "next/image";
import Link from "next/link";
import { allEvents } from "@/components/create/steps";

/** The four events in the order in which a family holds them: where each round picture stands, in the units of the thread. */
const stops = [
  ["haldi", 34, 58],
  ["engagements", 122, 66],
  ["weddings", 210, 58],
  ["receptions", 298, 66],
] as const;

/** The last fold of the invitation: many events, one video. A gold thread runs through the four pictures into a small upright video. */
export function Strip() {
  return (
    <aside className="slip" aria-labelledby="slip-h" data-rise="">
      <div className="slip-in">
        <div className="slip-art" aria-hidden="true">
          <svg viewBox="0 0 440 124" fill="none">
            <path className="slip-thread" pathLength="1" d="M34 58C64 92 92 96 122 66S180 24 210 58S268 100 298 66S356 40 386 62" />
          </svg>
          {stops.map(([slug, x, y]) => (
            <Image key={slug} src={`/occasion-crops/round-${slug}.webp`} alt="" width={168} height={168} unoptimized style={{ left: `${(x / 440) * 100}%`, top: `${(y / 124) * 100}%` }} />
          ))}
          <svg className="slip-film" viewBox="0 0 70 124" fill="none">
            <rect x="1.5" y="1.5" width="67" height="121" rx="12" fill="#fff" stroke="var(--color-plum)" strokeWidth="2.4" />
            <rect x="7" y="7" width="56" height="110" rx="7" fill="var(--color-wine)" />
            <g className="slip-play">
              <circle cx="35" cy="62" r="17" fill="var(--color-gold)" />
              <path d="M30.5 54.2V69.8L43 62Z" fill="var(--color-plum)" stroke="var(--color-plum)" strokeWidth="2.6" strokeLinejoin="round" />
            </g>
          </svg>
        </div>
        <div className="slip-words">
          <h3 id="slip-h" className="display">
            Every celebration, <em>one video</em>
          </h3>
          <p>Invite them to the haldi, wedding and reception together.</p>
        </div>
        <Link href={allEvents} className="btn">
          Put all events in one video
        </Link>
      </div>
    </aside>
  );
}
