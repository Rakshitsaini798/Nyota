import { plainDigits } from "@/content/invitation";

/** Days are written as "2027-02-20" everywhere, and counted in UTC, so that no time zone can move them. */
export const isoOf = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
export const partsOfDay = (iso: string) => iso.split("-").map(Number) as [number, number, number];

const months = [
  ["jan", "जनवरी", "जानेवारी"],
  ["feb", "फरवरी", "फ़रवरी", "फेब्रुवारी"],
  ["mar", "मार्च"],
  ["apr", "अप्रैल", "एप्रिल"],
  ["may", "मई", "मे"],
  ["jun", "जून"],
  ["jul", "जुलाई", "जुलै"],
  ["aug", "अगस्त", "ऑगस्ट"],
  ["sep", "सितंबर", "सितम्बर", "सप्टेंबर"],
  ["oct", "अक्टूबर", "अक्तूबर", "ऑक्टोबर"],
  ["nov", "नवंबर", "नवम्बर", "नोव्हेंबर"],
  ["dec", "दिसंबर", "दिसम्बर", "डिसेंबर"],
];

/**
 * Reads a day the way people in India write it: 20/2/2027, 20-02-27, 20 Feb 2027, February 20, २० फ़रवरी २०२७.
 * Without a year it is the next time that day comes. Empty when it is not a day.
 */
export function readDay(text: string, today: string): string {
  const t = plainDigits(text.toLowerCase())
    .replace(/(\d)(st|nd|rd|th)\b/g, "$1")
    .replace(/[,.]/g, " ")
    .trim();
  const [ty] = partsOfDay(today);
  const make = (y: number | undefined, m: number, d: number): string => {
    const year = y === undefined ? ty : y < 100 ? 2000 + y : y;
    const iso = isoOf(year, m - 1, d);
    // 31 February would become a day in March
    if (m < 1 || m > 12 || partsOfDay(iso)[2] !== d || year < 1900 || year > 9999) return "";
    return y === undefined && iso < today ? make(ty + 1, m, d) : iso;
  };
  let hit = t.match(/^(\d{4})[-/ ](\d{1,2})[-/ ](\d{1,2})$/);
  if (hit) return make(+hit[1], +hit[2], +hit[3]);
  hit = t.match(/^(\d{1,2})[-/ ]+(\d{1,2})(?:[-/ ]+(\d{4}|\d{2}))?$/);
  if (hit) return make(hit[3] ? +hit[3] : undefined, +hit[2], +hit[1]);
  const word = t.match(/[^\d\s/-]{2,}/g)?.find((w) => months.some((names) => names.some((n) => w.startsWith(n))));
  const numbers = t.match(/\d+/g)?.map(Number) ?? [];
  if (!word || !numbers.length || numbers.length > 2) return "";
  const day = numbers.find((n) => n <= 31);
  const year = numbers.find((n) => n !== day);
  return day === undefined ? "" : make(year, months.findIndex((names) => names.some((n) => word.startsWith(n))) + 1, day);
}
