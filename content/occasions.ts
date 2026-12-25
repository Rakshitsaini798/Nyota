import type { Occasion } from "./videos";

/** The six occasions, in the order of the folding invitation. `line` is the short text on each open leaf. */
export const occasionPages: { slug: string; name: Occasion; line: string }[] = [
  { slug: "weddings", name: "Weddings", line: "From the haldi to the reception." },
  { slug: "engagements", name: "Engagements", line: "Two families, one ring ceremony." },
  { slug: "birthdays", name: "Birthdays", line: "From the first to the sixtieth." },
  { slug: "parties", name: "Parties", line: "Diwali nights and reunions." },
  { slug: "housewarmings", name: "Housewarmings", line: "Griha pravesh, and the first chai." },
  { slug: "anniversaries", name: "Anniversaries", line: "One year together, or fifty." },
];
