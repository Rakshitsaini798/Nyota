import type { ReactNode } from "react";
import type { OccasionSlug } from "@/content/occasions";

/** One small line drawing for each event, for as long as a template has no video. */

type Of = OccasionSlug | "all";

const petals = (x: number, y: number, r: number) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
    <circle r={r} />
    <path d={`M${-r * 0.45} ${r * 0.1}A${r * 0.45} ${r * 0.45} 0 0 1 ${r * 0.45} ${r * 0.1}`} />
  </g>
);

const drawings: Record<Of, ReactNode> = {
  // The garland the couple exchange
  weddings: (
    <>
      {[
        [22, 12],
        [19, 24],
        [19, 36.5],
        [22.5, 48.5],
        [30, 58.5],
        [40.5, 65],
        [55.5, 65],
        [66, 58.5],
        [73.5, 48.5],
        [77, 36.5],
        [77, 24],
        [74, 12],
      ].map(([x, y]) => petals(x, y, 5.6))}
      <circle cx="48" cy="69" r="7.4" />
      <circle cx="48" cy="69" r="3" />
      <path d="M44 76L41 90M48 76.6V93M52 76L55 90" />
    </>
  ),
  engagements: (
    <>
      <circle cx="48" cy="62" r="25" />
      <circle cx="48" cy="62" r="19.5" />
      <path d="M36 12H60L68 22L48 40L28 22ZM28 22H68M36 12L41 22L48 40L55 22L60 12" />
      <path d="M82 14V24M77 19H87M16 34V42M12 38H20" />
    </>
  ),
  // The bowl of haldi, with its leaves
  haldi: (
    <>
      <path d="M16 50H80Q83 50 82 54Q80 58 76 58H20Q16 58 14 54Q13 50 16 50Z" />
      <path d="M21 58C23 74 33 82 48 82C63 82 73 74 75 58" />
      <path d="M34 82H62L66 88H30Z" />
      <path d="M22 50C25 36 36 39 42 33C48 27 57 28 61 34C67 39 73 40 74 50" />
      <path d="M36 44C44 38 58 38 60 43C61 47 50 47 48 43.5" />
      <path d="M27 38C16 34 10 25 9 13C21 17 28 26 29 37M69 38C80 34 86 25 87 13C75 17 68 26 67 37" />
      <path d="M14 20L25 34M82 20L71 34" />
      <path d="M28 68Q48 76 68 68" />
    </>
  ),
  // The lights over the evening
  receptions: (
    <>
      <path d="M48 5V28M42 28H54L51 38C58 46 57 56 48 62C39 56 38 46 45 38Z" />
      <path d="M48 62V71M45 71A3 3 0 1 0 51 71A3 3 0 1 0 45 71" />
      <path d="M14 48C14 68 32 68 40 56M82 48C82 68 64 68 56 56M29 46C29 57 37 58 42 52M67 46C67 57 59 58 54 52" />
      <path d="M9 48H19M77 48H87M25 46H33M63 46H71M14 48V40M82 48V40M29 46V38M67 46V38" />
      <path d="M14 38C10.5 34 11.5 30 14 26C16.5 30 17.5 34 14 38ZM82 38C78.5 34 79.5 30 82 26C84.5 30 85.5 34 82 38ZM29 36C25.5 32 26.5 28 29 24C31.5 28 32.5 32 29 36ZM67 36C63.5 32 64.5 28 67 24C69.5 28 70.5 32 67 36Z" />
      <path d="M20 86H76M30 80V86M48 78V86M66 80V86" />
    </>
  ),
  // Several days on one garland
  all: (
    <>
      <path d="M8 14C14 34 24 50 40 58M88 14C82 34 72 50 56 58" />
      {[
        [11, 24, 6.5],
        [22, 45, 8],
        [85, 24, 6.5],
        [74, 45, 8],
      ].map(([x, y, r]) => petals(x, y, r))}
      <circle cx="48" cy="60" r="13" />
      <circle cx="48" cy="60" r="5.4" />
      <path d="M48 47V54.6M48 65.4V73M35 60H42.6M53.4 60H61M38.8 50.8L44.2 56.2M51.8 63.8L57.2 69.2M57.2 50.8L51.8 56.2M44.2 63.8L38.8 69.2" />
      <path d="M43 72L39 88M48 73V91M53 72L57 88" />
    </>
  ),
};

export const Drawing = ({ of }: { of: Of }) => (
  <svg className="reel-drawing" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {drawings[of]}
  </svg>
);
