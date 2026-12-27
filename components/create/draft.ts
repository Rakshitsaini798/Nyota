import { useSyncExternalStore } from "react";
import type { ChapterId } from "@/content/chapters";
import type { Field, FieldId } from "@/content/fields";
import { type Details, plainDigits } from "@/content/invitation";
import type { Language } from "@/content/languages";
import { oneSeat, type Seat, type Way } from "@/content/photos";
import type { Template } from "@/content/templates";

/**
 * What a customer has filled in so far. This is the one object to send when ordering
 * is connected. Until then it stays in this browser tab (sessionStorage) and goes nowhere:
 * closing the tab clears it, and nothing in it is ever put in the web address.
 * The photos themselves are too large for that. They are in photos/store.ts, and here are only
 * their numbers and how each one stands in its frame.
 *
 * Details are kept by field and photos by person, not by template, so changing the template or the occasion
 * and coming back loses nothing, and nothing ends up with the wrong person.
 */
export type Draft = {
  template: string;
  language: Language;
  details: Details;
  photos: Partial<Record<Seat, Placed>>;
  /** Two portraits or one photo together, once the customer has used one of them. */
  way: Way | "";
  /** Who invites. That side comes first. */
  from: "first" | "second" | "both";
  /** The second person comes first. */
  turned: boolean;
  /** What the customer calls the two, instead of "Bride" and "Groom". */
  roles: { first?: string; second?: string };
  /** The chapter of "Details" that is open. Empty until one has been, "none" when all are folded. */
  open: ChapterId | "none" | "";
  /** Chapters the customer has gone through. */
  seen: ChapterId[];
};

/**
 * A photo in its frame. `w` and `h` are the size of the customer's own file in pixels. The frame is always
 * filled: `zoom` 1 just covers it, and `x` and `y` say which part shows, from 0 (left, top) to 1.
 */
export type Placed = { id: string; w: number; h: number; x: number; y: number; zoom: number };

const KEY = "nyota-create";
const empty: Draft = { template: "", language: "english", details: {}, photos: {}, way: "", from: "both", turned: false, roles: {}, open: "", seen: [] };

let draft: Draft | undefined;
const listeners = new Set<() => void>();

const read = (): Draft => {
  if (draft) return draft;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
    draft = { ...empty, ...saved, details: { ...saved.details } };
    // Written down by the page as it was before photos belonged to a person
    if (Array.isArray(saved.photos)) draft!.photos = {};
    if (saved.open === "photos") draft!.open = "names";
  } catch {
    // Storage is switched off, or holds something unreadable: start fresh
    draft = empty;
  }
  return draft!;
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
export const clearDraft = () => saveDraft({ ...empty, template: read().template });

/** The customer has typed something or added a photo, so there is an invitation to go on with. */
export const begun = (d: Draft) => Object.values(d.details).some((v) => v?.trim()) || Object.keys(d.photos).length > 0;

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

/** The chosen language, if this template is made in it. */
export const languageFor = (t: Template, draft: Draft): Language => (t.languages.includes(draft.language) ? draft.language : t.languages[0]);

/** How this template uses photos now: as the customer chose, if it can. Null when it is made without photos. */
export const wayOf = (t: Template, d: Draft): Way | null => (d.way && t.photos.includes(d.way) ? d.way : (t.photos[0] ?? null));

export type Person = "first" | "second";
/** The two people in the order in which they stand on the invitation. */
export const orderOf = (d: Draft): [Person, Person] => (d.turned ? ["second", "first"] : ["first", "second"]);

/** The places for photos on this invitation, in order. */
export function seatsOf(t: Template, d: Draft): Seat[] {
  const way = wayOf(t, d);
  return way === "each" ? orderOf(d) : way === "one" ? [oneSeat[t.occasion]] : [];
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

/** Letters as people count them: "मी" is one. */
export const lengthOf = (text: string) => (typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter().segment(text)].length : [...text].length);

export const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

/** What is wrong with one field, in words for the customer. Empty when nothing is. */
export function problemWith(f: Field, value = ""): string {
  const v = value.trim();
  if (!v) return f.optional ? "" : f.ask;
  if (f.kind === "number") {
    const n = plainDigits(v);
    return /^\d{1,3}$/.test(n) && +n >= 1 && +n <= f.max ? "" : `Please use a number from 1 to ${f.max}.`;
  }
  if (f.kind === "date") {
    if (!/^\d{4}-\d\d-\d\d$/.test(v)) return f.ask;
    if (v < today()) return "This day has passed. Please check the day and the year.";
    return +v.slice(0, 4) > new Date().getFullYear() + 5 ? "This is more than five years away. Please check the year." : "";
  }
  if (f.kind === "time") return /^\d\d:\d\d/.test(v) ? "" : f.ask;
  const over = lengthOf(v) - f.max;
  return over > 0 ? `Too long by ${over} ${over === 1 ? "letter" : "letters"}, so it would not fit in the video.` : "";
}

export const problemsIn = (t: Template, details: Details) => t.fields.filter((f) => problemWith(f, details[f.id]));
