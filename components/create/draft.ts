import { useSyncExternalStore } from "react";
import type { ChapterId } from "@/content/chapters";
import { type Event, eventBegun, eventName, eventTypes, type EventType, inOrder, typeFor } from "@/content/events";
import { eventFields, type Field, type FieldId, usual } from "@/content/fields";
import { type Details, writeTime } from "@/content/invitation";
import type { Language } from "@/content/languages";
import type { Seat, Way } from "@/content/photos";
import { type Template, templateOf } from "@/content/templates";

/**
 * What a customer has filled in so far. This is the one object to send when ordering
 * is connected. Until then it stays in this browser tab (sessionStorage) and goes nowhere:
 * closing the tab clears it, and nothing in it is ever put in the web address.
 * The photos themselves are too large for that. They are in photos/store.ts, and here are only
 * their numbers and how each one stands in its frame.
 *
 * Details are kept by field, photos by person and dates and places by event, not by template. So changing
 * the template and coming back loses nothing, and nothing ends up with the wrong person or event.
 */
export type Draft = {
  template: string;
  language: Language;
  details: Details;
  /** The events, in the order in which they are held (content/events.ts). */
  events: Event[];
  photos: Partial<Record<Seat, Placed>>;
  /** Two portraits or one photo together, once the customer has used one of them. */
  way: Way | "";
  /** Who invites. That side comes first. */
  from: "first" | "second" | "both";
  /** The second person comes first. */
  turned: boolean;
  /** A haldi for one of the two. The other one's name and photo are kept, but not shown. */
  alone: Person | "";
  /** What the customer calls the two, instead of "Bride" and "Groom". */
  roles: { first?: string; second?: string };
  /** The chapter of "Details" that is open. Empty until one has been, "none" when all are folded. */
  open: ChapterId | "none" | "";
  /** The event whose card is open. */
  card: string;
  /** Chapters the customer has gone through. */
  seen: ChapterId[];
};

/**
 * A photo in its frame. `w` and `h` are the size of the customer's own file in pixels. The frame is always
 * filled: `zoom` 1 just covers it, and `x` and `y` say which part shows, from 0 (left, top) to 1.
 */
export type Placed = { id: string; w: number; h: number; x: number; y: number; zoom: number };

const KEY = "nyota-create";
const empty: Draft = { template: "", language: "english", details: {}, events: [], photos: {}, way: "", from: "both", turned: false, alone: "", roles: {}, open: "", card: "", seen: [] };

let count = 0;
const newEvent = (type: EventType, more: Partial<Event> = {}): Event => ({ name: "", date: "", time: "", venue: "", city: "", ...more, id: `${Date.now().toString(36)}-${++count}`, type });

/** The event a design is made for. A design for several events leaves the choice to the customer. */
const ownEvent = (t?: Template) => (t && t.occasion !== "all" ? [newEvent(typeFor(t.occasion))] : []);

let draft: Draft | undefined;
const listeners = new Set<() => void>();

/** What an earlier version of this page wrote down, in the words of this one. */
function brought(saved: Record<string, unknown>): Draft {
  const was = (saved.details ?? {}) as Record<string, string>;
  const known = <T extends object>(from: T | undefined, keys: string[]) => Object.fromEntries(Object.entries(from ?? {}).filter(([key]) => keys.includes(key)));
  const now = {
    ...empty,
    ...saved,
    details: known(
      was,
      usual.map((f) => f.id),
    ),
  } as Draft;
  // One date and one venue, from before there were events: they are the event the design is made for
  if (!Array.isArray(saved.events)) {
    const t = templateOf(now.template);
    const [date, time, venue, city] = [was.date, was.time, was.venue, was.place].map((v) => v ?? "");
    now.events = date || time || venue || city ? [newEvent(t && t.occasion !== "all" ? typeFor(t.occasion) : "wedding", { date, time, venue, city })] : ownEvent(t);
  }
  const chapter = (id: string) => (id === "day" || id === "place" ? "events" : id === "photos" ? "names" : id) as ChapterId;
  now.open = chapter(now.open) as Draft["open"];
  now.seen = [...new Set(now.seen.map(chapter))];
  // Written down before photos belonged to a person, or for an occasion that is not offered any more
  now.photos = Array.isArray(saved.photos) ? {} : known(now.photos, ["first", "second", "pair"]);
  return now;
}

const read = (): Draft => {
  if (draft) return draft;
  try {
    draft = brought(JSON.parse(sessionStorage.getItem(KEY) ?? "{}"));
  } catch {
    // Storage is switched off, or holds something unreadable: start fresh
    draft = empty;
  }
  return draft;
};

const tellAll = () => {
  for (const tell of listeners) tell();
};

/** Changes what is shown, without writing it down yet. For every step of a movement. */
export function showDraft(change: Partial<Draft>) {
  draft = { ...read(), ...change };
  tellAll();
}

export function saveDraft(change: Partial<Draft>) {
  draft = { ...read(), ...change };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Still kept in memory until the page is closed
  }
  tellAll();
}

export const saveDetail = (id: FieldId, value: string) => saveDraft({ details: { ...read().details, [id]: value } });

/** What is known right now, for something that finishes later, such as opening a photo. */
export const draftNow = () => read();

/** Forgets everything that was typed. The template stays, because it says nothing about the customer. */
export const clearDraft = () => saveDraft({ ...empty, template: read().template, events: ownEvent(templateOf(read().template)) });

/** The customer has typed something or added a photo, so there is an invitation to go on with. */
export const begun = (d: Draft) => Object.values(d.details).some((v) => v?.trim()) || Object.keys(d.photos).length > 0 || d.events.some(eventBegun);

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => listeners.delete(tell);
};
export const useDraft = () => useSyncExternalStore(subscribe, read, () => empty);

/** False until what this tab remembers has been read. Nothing may be decided from the details before that. */
export const useDraftRead = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

/**
 * A design has been chosen. Everything that was typed stays. Only an event that was chosen for the customer
 * by the last design, and that nobody has touched, makes room for the one this design is made for.
 */
export function takeDesign(t: Template) {
  const { template, events, open } = read();
  const other = template !== t.slug;
  const own = other && t.occasion !== "all" && !events.some(eventBegun) ? ownEvent(t) : null;
  saveDraft({
    template: t.slug,
    events: own ?? inOrder(events),
    ...(own && { card: "" }),
    // Another design may need something the last one did not: then what is missing opens
    ...(template && other && open === "none" && { open: "" }),
  });
}

/** The chosen language, if this template is made in it. */
export const languageFor = (t: Template, draft: Draft): Language => (t.languages.includes(draft.language) ? draft.language : t.languages[0]);

/* ---- The events ---- */

/** Adds one of the four, or one with a name of its own, where it belongs. Says which one it is. */
export function addEvent(type: EventType) {
  const e = newEvent(type);
  saveDraft({ events: inOrder([...read().events, e]) });
  return e.id;
}
export const saveEvent = (id: string, change: Partial<Event>) => saveDraft({ events: read().events.map((e) => (e.id === id ? { ...e, ...change } : e)) });
export const removeEvent = (id: string) => saveDraft({ events: read().events.filter((e) => e.id !== id), ...(read().card === id && { card: "" }) });

/** Puts the events in order by day and time. It waits until a card is folded, so that nothing moves away under the customer's hands. */
export function sortEvents() {
  const { events } = read();
  const sorted = inOrder(events);
  if (sorted.some((e, i) => e !== events[i])) saveDraft({ events: sorted });
}

/** "Haldi", or for an event that has no name yet, what it is for now. In English, for the page around the invitation. */
export const callEvent = (e: Event) => eventName(e, "en") || "New event";

const askedOf = (e: Event) => (e.type === "other" ? Object.values(eventFields) : Object.values(eventFields).filter((f) => f.id !== "name"));
/** What is still wrong with an event, in the order of its card. */
export const problemsOf = (e: Event) => askedOf(e).filter((f) => problemWith(f, e[f.id]));

/** Two events that start within this many minutes of each other are pointed out. */
const CLOSE = 120;
const minutes = (time: string) => +time.slice(0, 2) * 60 + +time.slice(3, 5);

/** What the customer may want to look at again. It never holds anyone up. */
export function adviceOn(e: Event, events: Event[]) {
  if (e.date && e.date < today()) return "This day has passed. If that is not right, please check the day and the year.";
  if (+e.date.slice(0, 4) > new Date().getFullYear() + 5) return "This is more than five years away. Please check the year.";
  const near = events.find((o) => o.id !== e.id && o.date && o.date === e.date && o.time && e.time && Math.abs(minutes(o.time) - minutes(e.time)) < CLOSE);
  if (!near) return "";
  const at = writeTime(near.time, "en");
  return near.time === e.time
    ? `${callEvent(near)} starts at the same time, ${at}. Can your guests come to both?`
    : `${callEvent(near)} starts at ${at} on the same day. Is there time enough between the two?`;
}

/** The four of them, and whether the customer has chosen each. */
export const chosenOf = (d: Draft) => eventTypes.map((known) => ({ ...known, event: d.events.find((e) => e.type === known.type) }));

/* ---- The two people, and their photos ---- */

export type Person = "first" | "second";

/** Only a haldi can be for one person, because families often hold it separately. */
export const mayBeAlone = (t: Template, d: Draft) => (d.events.length ? d.events.every((e) => e.type === "haldi") : t.occasion === "haldi");
/** The one person this invitation is for, or null when it is for both. */
export const aloneIn = (t: Template, d: Draft): Person | null => (d.alone && mayBeAlone(t, d) ? d.alone : null);

/** The people in the order in which they stand on the invitation. */
export const orderOf = (t: Template, d: Draft): Person[] => {
  const alone = aloneIn(t, d);
  return alone ? [alone] : d.turned ? ["second", "first"] : ["first", "second"];
};

/** What this template asks for now. For one person, not the name and the family of the other. */
export function fieldsOf(t: Template, d: Draft): Field[] {
  const alone = aloneIn(t, d);
  const other: FieldId[] = !alone ? [] : alone === "first" ? ["second", "family2"] : ["first", "family1"];
  return t.fields.filter((f) => !other.includes(f.id));
}

/** How this template uses photos now: as the customer chose, if it can. Null when it is made without photos. */
export function wayOf(t: Template, d: Draft): Way | null {
  if (!t.photos.length) return null;
  // One person has one portrait
  return aloneIn(t, d) ? "each" : d.way && t.photos.includes(d.way) ? d.way : t.photos[0];
}

/** The places for photos on this invitation, in order. */
export function seatsOf(t: Template, d: Draft): Seat[] {
  const way = wayOf(t, d);
  return way === "each" ? orderOf(t, d) : way === "one" ? ["pair"] : [];
}
export const photosIn = (t: Template, d: Draft) => seatsOf(t, d).flatMap((seat) => (d.photos[seat] ? [{ seat, photo: d.photos[seat] }] : []));

/** What stands above a person's name. */
export const roleOf = (t: Template, d: Draft, who: Person) => d.roles[who]?.trim() || t.fields.find((f) => f.id === who)?.label || "";
/** "Bride’s family", or with the name where both are called the same. */
export function familyOf(t: Template, d: Draft, who: Person) {
  const [a, b] = [roleOf(t, d, "first"), roleOf(t, d, "second")];
  const same = a.toLowerCase() === b.toLowerCase();
  const name = d.details[who]?.trim().split(/\s+/)[0];
  return `${same ? name || (who === "first" ? "First" : "Second") : roleOf(t, d, who)}${same && !name ? "" : "’s"} family`;
}

/* ---- What is missing ---- */

/** Letters as people count them: "मी" is one. */
export const lengthOf = (text: string) => (typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter().segment(text)].length : [...text].length);

export const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

/** What is wrong with one field, in words for the customer. Empty when nothing is. */
export function problemWith(f: Field<string>, value = ""): string {
  const v = value.trim();
  if (!v) return f.optional ? "" : f.ask;
  if (f.kind === "date") return /^\d{4}-\d\d-\d\d$/.test(v) ? "" : f.ask;
  if (f.kind === "time") return /^\d\d:\d\d/.test(v) ? "" : f.ask;
  const over = lengthOf(v) - f.max;
  return over > 0 ? `Too long by ${over} ${over === 1 ? "letter" : "letters"}, so it would not fit in the video.` : "";
}

/** How many events there are too many for this design. */
export const overBy = (t: Template, d: Draft) => Math.max(0, d.events.length - t.events);

/** How many things still need another look, in all of the chapters. */
export const problemsIn = (t: Template, d: Draft) =>
  fieldsOf(t, d).filter((f) => problemWith(f, d.details[f.id])).length + (d.events.length ? d.events.reduce((n, e) => n + problemsOf(e).length, 0) : 1) + (overBy(t, d) ? 1 : 0);
