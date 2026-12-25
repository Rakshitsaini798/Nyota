import { useSyncExternalStore } from "react";
import type { Field, FieldId } from "@/content/fields";
import { type Details, plainDigits } from "@/content/invitation";
import type { Language } from "@/content/languages";
import type { Template } from "@/content/templates";

/**
 * What a customer has filled in so far. This is the one object to send when ordering
 * is connected. Until then it stays in this browser tab (sessionStorage) and goes nowhere:
 * closing the tab clears it, and nothing in it is ever put in the web address.
 *
 * Details are kept by field, not by template, so changing the template or the occasion
 * and coming back loses nothing.
 */
export type Draft = { template: string; language: Language; details: Details };

const KEY = "nyota-create";
const empty: Draft = { template: "", language: "english", details: {} };

let draft: Draft | undefined;
const listeners = new Set<() => void>();

const read = (): Draft => {
  if (draft) return draft;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
    draft = { ...empty, ...saved, details: { ...saved.details } };
  } catch {
    // Storage is switched off, or holds something unreadable: start fresh
    draft = empty;
  }
  return draft!;
};

export function saveDraft(change: Partial<Draft>) {
  draft = { ...read(), ...change };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Still kept in memory until the page is closed
  }
  for (const tell of listeners) tell();
}

export const saveDetail = (id: FieldId, value: string) => saveDraft({ details: { ...read().details, [id]: value } });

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

/** Letters as people count them: "मी" is one. */
export const lengthOf = (text: string) => (typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter().segment(text)].length : [...text].length);

const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

/** What is wrong with one field, in words for the customer. Empty when nothing is. */
export function problemWith(f: Field, value = ""): string {
  const v = value.trim();
  if (!v) return f.optional ? "" : f.ask;
  if (f.kind === "number") {
    const n = plainDigits(v);
    return /^\d{1,3}$/.test(n) && +n >= 1 && +n <= f.max ? "" : `Use a number from 1 to ${f.max}.`;
  }
  if (f.kind === "date") {
    if (!/^\d{4}-\d\d-\d\d$/.test(v)) return f.ask;
    if (v < today()) return "This date has passed. Check the day and the year.";
    return +v.slice(0, 4) > new Date().getFullYear() + 5 ? "This is more than five years away. Check the year." : "";
  }
  if (f.kind === "time") return /^\d\d:\d\d/.test(v) ? "" : f.ask;
  const over = lengthOf(v) - f.max;
  return over > 0 ? `Too long by ${over} ${over === 1 ? "letter" : "letters"}, so it would not fit in the video.` : "";
}

export const problemsIn = (t: Template, details: Details) => t.fields.filter((f) => problemWith(f, details[f.id]));
