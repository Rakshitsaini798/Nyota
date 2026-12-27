import { type Event, eventName, eventTypeOf, type EventType } from "./events";
import { type EventFieldId, eventFields, type Field, type FieldId } from "./fields";
import type { LanguageCode } from "./languages";

/**
 * The fixed words on the sample invitation, and how it writes dates, times and numbers. The names of the events are in events.ts.
 * TO CONFIRM: have a Hindi and a Marathi reader check these before launch.
 */
export const and: Record<LanguageCode, string> = { en: "&", hi: "और", mr: "आणि" };

export const fixed: Record<LanguageCode, { invited: string; families: string; family: string; closing: string; of: (event: string) => string }> = {
  en: { invited: "You are invited", families: "With our families", family: "With our family", closing: "We look forward to seeing you.", of: (event) => `${event} invitation` },
  hi: { invited: "सादर निमंत्रण", families: "निवेदक", family: "निवेदक", closing: "हम आपकी प्रतीक्षा करेंगे।", of: (event) => event },
  mr: { invited: "सस्नेह निमंत्रण", families: "निमंत्रक", family: "निमंत्रक", closing: "आम्ही आपली वाट पाहू.", of: (event) => event },
};

const deva = (n: number | string) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[+d]);
/** Reads ६ as 6, for people who type numbers on a Hindi or Marathi keyboard. */
export const plainDigits = (s: string) => s.replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));

/** "2027-02-18" as "Thu, 18 February", for the short lines in Create. The year only stands there when it is not `year`. */
export function shortDay(iso: string, year?: string) {
  const [weekday, day, month, y] = writeDate(iso, "en").replace(",", "").split(" ");
  return day ? `${weekday.slice(0, 3)}, ${day} ${month}${year && y !== year ? ` ${y}` : ""}` : "";
}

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
  // The two parts never stand on different lines
  if (code === "en") return `${clock}\u00a0${h < 12 ? "am" : "pm"}`;
  const i = h < 4 ? 3 : h < 12 ? 0 : h < 16 ? 1 : h < 20 ? 2 : 3;
  return code === "hi" ? `${["सुबह", "दोपहर", "शाम", "रात"][i]} ${clock} बजे` : `${["सकाळी", "दुपारी", "संध्याकाळी", "रात्री"][i]} ${deva(clock)} वाजता`;
}

export type Details = Partial<Record<FieldId, string>>;

/** A line, and the field it comes from. */
export type Line = { id: FieldId; text: string };
/** An event in the words of the invitation. */
export type Written = { id: string; type: EventType; name: string; date: string; time: string; venue: string; city: string };

/**
 * The words of an invitation, ready to lay out. Lines that were left empty are left out. `turned` puts the second person first.
 * Only what is in `fields` can appear: details typed for something else are kept, but must not show up here.
 */
export function writeInvitation(fields: Field[], d: Details, code: LanguageCode, turned = false) {
  const lines = (ids: FieldId[]): Line[] => ids.flatMap((id) => (fields.some((f) => f.id === id) && d[id]?.trim() ? [{ id, text: d[id].trim() }] : []));
  const families = lines(turned ? ["family2", "family1"] : ["family1", "family2"]);
  const alone = !fields.some((f) => f.id === "first") || !fields.some((f) => f.id === "second");
  return {
    names: lines(turned ? ["second", "first"] : ["first", "second"]),
    by: families.length ? { label: alone ? fixed[code].family : fixed[code].families, lines: families } : null,
    note: lines(["note"])[0]?.text ?? "",
  };
}

export const writeEvent = (e: Event, code: LanguageCode): Written => ({
  id: e.id,
  type: e.type,
  name: eventName(e, code),
  date: e.date && writeDate(e.date, code),
  time: e.time && writeTime(e.time, code),
  venue: e.venue.trim(),
  city: e.city.trim(),
});

/** The customer's details, with an example in every place that has to be filled in and is still empty, and in the ones in `also`. For the card beside the form. */
export function withExamples(fields: Field[], d: Details, code: LanguageCode, also: string[] = []): Details {
  const examples = fields.filter((f) => (!f.optional || also.includes(f.id)) && !d[f.id]?.trim()).map((f) => [f.id, f.example?.[code] ?? ""]);
  return { ...d, ...Object.fromEntries(examples) };
}

const days: Record<EventType, [date: string, time: string]> = {
  haldi: ["2027-02-18", "10:00"],
  engagement: ["2027-02-17", "12:00"],
  other: ["2027-02-19", "18:30"],
  wedding: ["2027-02-20", "19:00"],
  reception: ["2027-02-21", "20:00"],
};
/** The same for one event. */
export function eventWithExamples(e: Event, code: LanguageCode, also: string[] = []): Event {
  const [date, time] = days[e.type];
  const example = (id: "name" | "venue" | "city") => eventFields[id].example![code];
  const wants = (id: EventFieldId) => !e[id].trim() && (id === "name" ? !eventTypeOf(e.type) : !eventFields[id].optional || also.includes(id));
  return {
    ...e,
    ...(wants("name") && { name: example("name") }),
    ...(wants("date") && { date }),
    ...(wants("time") && { time }),
    ...(wants("venue") && { venue: example("venue") }),
    ...(wants("city") && { city: example("city") }),
  };
}
