/**
 * The chapters of the "Details" step in Create, in order. Which questions stand in a chapter is said
 * by each field (`group` in content/fields.ts). The names stand under the photos, in one scene, and
 * the events are one card each.
 *
 * `title` has its red word second, `line` is the friendly line under it, and `short` is its name
 * on phones, where all of them share one line. The line of the names is followed by a word about photos.
 */
export type ChapterId = "names" | "events" | "note";
export type Chapter = { id: ChapterId; title: [string, string]; line: string; short: string };

export const chapters: Chapter[] = [
  { id: "names", title: ["The", "two of you"], line: "Add your names.", short: "Names" },
  { id: "events", title: ["Your", "events"], line: "Which events are you inviting them to?", short: "Events" },
  { id: "note", title: ["A personal", "note"], line: "A few words from you, if you like.", short: "Note" },
];
