import type { OccasionSlug } from "./occasions";

/**
 * The chapters of the "Details" step in Create, in order. Which questions stand in a chapter is said
 * by each field (`group` in content/fields.ts). "photos" is left out for templates without photos.
 *
 * `title` has its red word second, `line` is the friendly line under it, and `short` is its name
 * on phones, where all of them share one line.
 */
export type ChapterId = "names" | "photos" | "day" | "place" | "note";
export type Chapter = { id: ChapterId; title: [string, string]; line: string; short: string };

const usual: Record<ChapterId, Omit<Chapter, "id">> = {
  names: { title: ["The", "names"], line: "Who are we celebrating?", short: "Names" },
  photos: { title: ["Your", "photos"], line: "A few favourites, if you like.", short: "Photos" },
  day: { title: ["The", "day"], line: "When should your guests arrive?", short: "Day" },
  place: { title: ["The", "place"], line: "Where will everyone gather?", short: "Place" },
  note: { title: ["A personal", "note"], line: "A few words from you, if you like.", short: "Note" },
};

const own: Record<OccasionSlug, Partial<Record<ChapterId, Partial<Omit<Chapter, "id">>>>> = {
  weddings: { photos: { line: "A few favourites of the two of you, if you like." } },
  engagements: { photos: { line: "A few favourites of the two of you, if you like." } },
  birthdays: {
    names: { title: ["The birthday", "star"], line: "Whose birthday is it?", short: "Name" },
    day: { line: "When does the party start?" },
    place: { line: "Where is the party?" },
  },
  parties: {
    names: { title: ["The", "party"], line: "What is it called, and who is hosting?", short: "Party" },
    day: { line: "When does it start?" },
    place: { line: "Where is it?" },
  },
  housewarmings: {
    names: { title: ["Your", "family"], line: "Whose new home is it?", short: "Family" },
    photos: { line: "Your family, or a first look at the home." },
    place: { title: ["The new", "home"], line: "Where will your guests find you?", short: "Home" },
  },
  anniversaries: {
    names: { title: ["The", "couple"], short: "Couple" },
    photos: { line: "Then and now, perhaps." },
  },
};

const order: ChapterId[] = ["names", "photos", "day", "place", "note"];

export const chaptersFor = (occasion: OccasionSlug, withPhotos: boolean): Chapter[] => order.filter((id) => id !== "photos" || withPhotos).map((id) => ({ id, ...usual[id], ...own[occasion][id] }));
