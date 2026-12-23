import type { Occasion } from "./videos";

export type OccasionInfo = {
  slug: string;
  name: Occasion;
  line: string;
  /** Colour token names, e.g. "rosewood" with "rosewood-soft". */
  colour: string;
  /** A second strong colour used only inside the artwork. */
  accent: string;
};

export const occasionInfo: OccasionInfo[] = [
  { slug: "weddings", name: "Weddings", line: "The big day, and every function before it", colour: "rosewood", accent: "marigold" },
  { slug: "engagements", name: "Engagements", line: "For the day the rings are exchanged", colour: "peacock", accent: "marigold" },
  { slug: "birthdays", name: "Birthdays", line: "First, eighteenth or eightieth", colour: "marigold", accent: "rosewood" },
  { slug: "parties", name: "Parties", line: "Sangeet, dinner or a night with friends", colour: "plum", accent: "marigold" },
  { slug: "housewarmings", name: "Housewarmings", line: "Griha pravesh and the first cup of chai", colour: "terracotta", accent: "marigold" },
  { slug: "anniversaries", name: "Anniversaries", line: "One year, or fifty", colour: "leaf", accent: "rosewood" },
];
