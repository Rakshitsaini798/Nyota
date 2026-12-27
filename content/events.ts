import type { LanguageCode } from "./languages";
import type { OccasionSlug } from "./occasions";

/**
 * The events an invitation can hold. A customer picks one or several in "Your events", and can add
 * others with a name of their own, such as Mehendi or Sangeet: those have the type "other".
 *
 * `usual` is about when an event starts. It only decides where an event stands in the list while its time is still empty.
 *
 * TO CONFIRM: the Hindi and Marathi names need a native reader's check. Set a language to `true` in
 * `eventNamesChecked` once it has been checked, and the yellow mark in Create goes away.
 */
export type EventType = "haldi" | "engagement" | "wedding" | "reception" | "other";

type Known = { type: Exclude<EventType, "other">; occasion: OccasionSlug; name: Record<LanguageCode, string>; usual: string };

export const eventTypes: Known[] = [
  { type: "haldi", occasion: "haldi", name: { en: "Haldi", hi: "हल्दी", mr: "हळद" }, usual: "10:00" },
  { type: "engagement", occasion: "engagements", name: { en: "Engagement", hi: "सगाई", mr: "साखरपुडा" }, usual: "12:00" },
  { type: "wedding", occasion: "weddings", name: { en: "Wedding", hi: "विवाह", mr: "विवाह" }, usual: "18:00" },
  { type: "reception", occasion: "receptions", name: { en: "Reception", hi: "स्वागत समारोह", mr: "स्वागत समारंभ" }, usual: "20:00" },
];

export const eventNamesChecked: Record<LanguageCode, boolean> = { en: true, hi: false, mr: false };

/** Names to start from for an event of one's own. TO CONFIRM with the others. */
export const ownNames: Record<LanguageCode, string[]> = { en: ["Mehendi", "Sangeet"], hi: ["मेहंदी", "संगीत"], mr: ["मेहंदी", "संगीत"] };

/**
 * One event, as it is saved. The video is made from an ordered list of these, the first event first.
 *   type   which event it is
 *   name   what the customer calls it. Only for the type "other", and empty for the four above
 *   date   "2027-02-18"
 *   time   "10:00", or empty
 *   venue, city   as the customer typed them. The city is optional
 * `id` only tells the events of one invitation apart.
 */
export type Event = { id: string; type: EventType; name: string; date: string; time: string; venue: string; city: string };

export const eventTypeOf = (type: EventType) => eventTypes.find((e) => e.type === type);
export const typeFor = (occasion: OccasionSlug) => eventTypes.find((e) => e.occasion === occasion)!.type;

/** "Haldi", in the language that is asked for, or the customer's own name. Empty while that is still missing. */
export const eventName = (e: Event, code: LanguageCode) => eventTypeOf(e.type)?.name[code] ?? e.name.trim();

/** The customer has added something to it. */
export const eventBegun = (e: Event) => [e.name, e.date, e.time, e.venue, e.city].some((v) => v.trim());

const when = (e: Event) => `${e.date || "9999-99-99"} ${e.time || (eventTypeOf(e.type)?.usual ?? "16:00")}`;
/** By day and time. Events without a day come last, in the order in which they are usually held. */
export const inOrder = (events: Event[]) => [...events].sort((a, b) => when(a).localeCompare(when(b)));
