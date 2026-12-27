import type { Field, FieldId } from "./fields";
import type { LanguageCode } from "./languages";
import type { OccasionSlug } from "./occasions";

/**
 * The fixed words on the sample invitation, and how it writes dates, times and numbers.
 * TO CONFIRM: have a Hindi and a Marathi reader check these before launch.
 */
export const headings: Record<LanguageCode, Record<OccasionSlug, string>> = {
  en: {
    weddings: "Wedding invitation",
    engagements: "Engagement",
    birthdays: "Birthday invitation",
    parties: "You are invited to",
    housewarmings: "Housewarming",
    anniversaries: "Wedding anniversary",
  },
  hi: { weddings: "शुभ विवाह", engagements: "सगाई", birthdays: "जन्मदिन", parties: "सादर निमंत्रण", housewarmings: "गृह प्रवेश", anniversaries: "विवाह की वर्षगाँठ" },
  mr: { weddings: "शुभ विवाह", engagements: "साखरपुडा", birthdays: "वाढदिवस", parties: "सस्नेह निमंत्रण", housewarmings: "गृहप्रवेश", anniversaries: "लग्नाचा वाढदिवस" },
};

export const and: Record<LanguageCode, string> = { en: "&", hi: "और", mr: "आणि" };

const small: Record<LanguageCode, { families: string; hosts: string; age: (n: number) => string; years: (n: number) => string }> = {
  en: {
    families: "With our families",
    hosts: "Hosted by",
    age: (n) => `Turning ${n}`,
    years: (n) => (n === 1 ? "One year together" : `${n} years together`),
  },
  hi: { families: "निवेदक", hosts: "निवेदक", age: (n) => `${n} वर्ष`, years: (n) => (n === 1 ? "साथ का 1 वर्ष" : `साथ के ${n} वर्ष`) },
  mr: { families: "निमंत्रक", hosts: "निमंत्रक", age: (n) => `${deva(n)} ${n === 1 ? "वर्ष" : "वर्षे"}`, years: (n) => (n === 1 ? "सहजीवनाचे १ वर्ष" : `सहजीवनाची ${deva(n)} वर्षे`) },
};

/** The number for a gold seal, with the small word above or under it: "Turning 6", "25 years". */
export function seal(kind: "age" | "years", value: string, code: LanguageCode) {
  const n = Number(plainDigits(value)) || 0;
  const [before, after] = {
    en: kind === "age" ? ["Turning", ""] : ["", n === 1 ? "year" : "years"],
    hi: ["", "वर्ष"],
    mr: ["", n === 1 ? "वर्ष" : "वर्षे"],
  }[code];
  return { before, number: n ? (code === "mr" ? deva(n) : String(n)) : "", after };
}

const deva = (n: number | string) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[+d]);
/** Reads ६ as 6, for people who type numbers on a Hindi or Marathi keyboard. */
export const plainDigits = (s: string) => s.replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));

/** "2027-02-20" as "Saturday, 20 February 2027", in the invitation's language. */
export function writeDate(iso: string, code: LanguageCode) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  const parts = new Intl.DateTimeFormat(`${code}-IN`, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).formatToParts(Date.UTC(y, m - 1, d));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  // Browsers do not agree on the digits: Safari writes Marathi dates with 0 to 9. So they are always written here
  const digits = (n: string) => (code === "mr" ? deva(n) : plainDigits(n));
  return `${part("weekday")}, ${digits(part("day"))} ${part("month")} ${digits(part("year"))}`;
}

/** "19:00" as "7:00 pm", or with the part of the day in Hindi and Marathi. */
export function writeTime(value: string, code: LanguageCode) {
  const [h, m] = value.split(":").map(Number);
  if (!Number.isInteger(h) || !Number.isInteger(m)) return "";
  const clock = `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  if (code === "en") return `${clock} ${h < 12 ? "am" : "pm"}`;
  const i = h < 4 ? 3 : h < 12 ? 0 : h < 16 ? 1 : h < 20 ? 2 : 3;
  return code === "hi" ? `${["सुबह", "दोपहर", "शाम", "रात"][i]} ${clock} बजे` : `${["सकाळी", "दुपारी", "संध्याकाळी", "रात्री"][i]} ${deva(clock)} वाजता`;
}

export type Details = Partial<Record<FieldId, string>>;

/** A line, and the field it comes from. */
export type Line = { id: FieldId; text: string };

/** The words of an invitation, ready to lay out. Lines that were left empty are left out. `turned` puts the second person first. */
export function writeInvitation({ occasion, fields }: { occasion: OccasionSlug; fields: Field[] }, d: Details, code: LanguageCode, turned = false) {
  // Only what this template asks for: details typed for another occasion are kept, but must not appear here
  const get = (id: FieldId) => (fields.some((f) => f.id === id) ? (d[id] ?? "").trim() : "");
  const number = (id: FieldId) => Number(plainDigits(get(id))) || 0;
  const lines = (ids: FieldId[]): Line[] => ids.map((id) => ({ id, text: get(id) })).filter((l) => l.text);
  const pair = lines(turned ? ["second", "first"] : ["first", "second"]);
  const names = pair.length ? pair : lines(["name", "title", "hosts"]).slice(0, 1);
  const families = lines(turned ? ["family2", "family1"] : ["family1", "family2"]);
  const hosts = names[0]?.id === "hosts" ? [] : lines(["hosts"]);
  return {
    heading: headings[code][occasion],
    names,
    sub: number("age") ? small[code].age(number("age")) : number("years") ? small[code].years(number("years")) : "",
    by: families.length ? { label: small[code].families, lines: families } : hosts.length ? { label: small[code].hosts, lines: hosts } : null,
    date: get("date") && writeDate(get("date"), code),
    time: get("time") && writeTime(get("time"), code),
    venue: get("venue"),
    place: get("place"),
    note: get("note"),
  };
}

/** The customer's details, with an example in every place that has to be filled in and is still empty, and in the ones in `also`. For the card beside the form. */
export function withExamples(fields: Field[], d: Details, code: LanguageCode, also: string[] = []): Details {
  const examples = fields
    .filter((f) => (!f.optional || also.includes(f.id)) && !d[f.id]?.trim())
    .map((f) => [f.id, f.kind === "date" ? "2027-02-20" : f.kind === "time" ? "19:00" : (f.example?.[code] ?? "")]);
  return { ...d, ...Object.fromEntries(examples) };
}
