import type { ReactNode } from "react";
import type { OccasionSlug } from "@/content/occasions";

/** One small line drawing for each occasion, for as long as a template has no video. */

const petals = (x: number, y: number, r: number) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
    <circle r={r} />
    <path d={`M${-r * 0.45} ${r * 0.1}A${r * 0.45} ${r * 0.45} 0 0 1 ${r * 0.45} ${r * 0.1}`} />
  </g>
);

const drawings: Record<OccasionSlug, ReactNode> = {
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
  birthdays: (
    <>
      <path d="M48 8C52.5 13 53 16 53 18A5 5 0 0 1 43 18C43 16 43.5 13 48 8Z" />
      <path d="M48 23V36M45 36V28H51V36" />
      <path d="M28 58V40A4 4 0 0 1 32 36H64A4 4 0 0 1 68 40V58" />
      <path d="M28 43C31.3 50 36.7 50 40 43C43.3 50 52.7 50 56 43C59.3 50 64.7 50 68 43" />
      <path d="M17 84V62A4 4 0 0 1 21 58H75A4 4 0 0 1 79 62V84" />
      <path d="M17 66C21.4 74 28.1 74 32.5 66C36.9 74 43.6 74 48 66C52.4 74 59.1 74 63.5 66C67.9 74 74.6 74 79 66" />
      <path d="M9 84H87" />
    </>
  ),
  // A lit diya
  parties: (
    <>
      <path d="M48 17C57 29 60 36 60 42A12 12 0 0 1 36 42C36 36 39 29 48 17Z" />
      <path d="M48 34C51 39 52.4 42 52.4 44.6A4.4 4.4 0 0 1 43.6 44.6C43.6 42 45 39 48 34Z" />
      <path d="M8 56C24 62 72 62 88 56C86 74 70 84 48 84C26 84 10 74 8 56Z" />
      <path d="M22 70C36 76 60 76 74 70" />
      <path d="M48 4V9M24 14L27.5 18M72 14L68.5 18M13 34L18 36M83 34L78 36" />
    </>
  ),
  // The door of the new home, with its string of leaves
  housewarmings: (
    <>
      <path d="M20 88V40A28 28 0 0 1 76 40V88" />
      <path d="M28 88V41A20 20 0 0 1 68 41V88M48 45V88M10 88H86" />
      <path d="M28 41H68" />
      <path d="M31 41Q35 50 35 52Q31.4 50 31 41ZM39.5 41Q43.5 50 41.5 54Q37.5 50 39.5 41ZM56.5 41Q58.5 50 54.5 54Q52.5 50 56.5 41ZM65 41Q64.6 50 61 52Q61 50 65 41Z" />
      <circle cx="43.5" cy="68" r="1.6" />
      <circle cx="52.5" cy="68" r="1.6" />
    </>
  ),
  // Two rings that hold each other
  anniversaries: (
    <>
      <path d="M53.6 35.5A24 24 0 1 0 53.6 66.5" />
      <path d="M50 39.8A18.5 18.5 0 1 0 50 62.2" />
      <circle cx="62" cy="51" r="24" />
      <circle cx="62" cy="51" r="18.5" />
      <path d="M48 6C44 1 36 5 39 11.5L48 19L57 11.5C60 5 52 1 48 6Z" />
    </>
  ),
};

export const Drawing = ({ of }: { of: OccasionSlug }) => (
  <svg className="reel-drawing" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {drawings[of]}
  </svg>
);
