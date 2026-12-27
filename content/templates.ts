import { type Field, fieldsFor } from "./fields";
import type { Language } from "./languages";
import type { OccasionSlug } from "./occasions";
import type { Way } from "./photos";
import type { Video } from "./videos";

/**
 * Every template on the site. All pages read from this one list, so adding an entry
 * here adds it to the gallery, its occasion, its own page and the Create page.
 * Every video is made for phones: 1080 x 1920 pixels, or the same shape in another size.
 *
 *   slug       its web address: /templates/marigold-morning
 *   languages  the languages it can be made in
 *   video      the file, for example "/videos/marigold-morning.mp4". Empty until you have it
 *   poster     a still picture shown while the video loads (optional)
 *   scenes     pictures from the video for its page, for example "/videos/marigold-1.jpg"
 *   fields     what the customer can change. fieldsFor.weddings is the usual wedding list
 *   photos     how it uses the customer's own photos: a portrait of each, one photo, or none (content/photos.ts)
 *   price      in rupees. Nothing is shown while it is null
 *
 * Delete `placeholder: true` once a template has its real name.
 *
 * TO CONFIRM: `photos` of every template. For now Palace Courtyard takes one photo of the couple and Rose Letter
 * none, so that every layout can be seen.
 */
export type Template = {
  slug: string;
  name: string;
  occasion: OccasionSlug;
  languages: Language[];
  style: Style;
  video: string;
  poster: string;
  scenes: string[];
  fields: Field[];
  photos: Way[];
  price: number | null;
  placeholder?: true;
};

export const styles = ["Floral", "Traditional", "Elegant", "Modern", "Playful"] as const;
export type Style = (typeof styles)[number];

/** The parts that are still the same for every template. */
const empty = { video: "", poster: "", scenes: ["", "", ""], price: null };

export const templates: Template[] = [
  {
    ...empty,
    slug: "marigold-morning",
    name: "Marigold Morning",
    occasion: "weddings",
    languages: ["english", "hindi", "marathi"],
    style: "Floral",
    fields: fieldsFor.weddings,
    photos: ["each", "one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "palace-courtyard",
    name: "Palace Courtyard",
    occasion: "weddings",
    languages: ["english", "hindi"],
    style: "Traditional",
    fields: fieldsFor.weddings,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "two-rings",
    name: "Two Rings",
    occasion: "engagements",
    languages: ["english", "hindi"],
    style: "Elegant",
    fields: fieldsFor.engagements,
    photos: ["each", "one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "rose-letter",
    name: "Rose Letter",
    occasion: "engagements",
    languages: ["english", "marathi"],
    style: "Floral",
    fields: fieldsFor.engagements,
    photos: [],
    placeholder: true,
  },
  {
    ...empty,
    slug: "paper-garlands",
    name: "Paper Garlands",
    occasion: "birthdays",
    languages: ["english", "hindi", "marathi"],
    style: "Playful",
    fields: fieldsFor.birthdays,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "candle-count",
    name: "Candle Count",
    occasion: "birthdays",
    languages: ["english", "hindi"],
    style: "Modern",
    fields: fieldsFor.birthdays,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "evening-lights",
    name: "Evening Lights",
    occasion: "parties",
    languages: ["english", "hindi"],
    style: "Modern",
    fields: fieldsFor.parties,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "dhol-night",
    name: "Dhol Night",
    occasion: "parties",
    languages: ["english", "hindi", "marathi"],
    style: "Traditional",
    fields: fieldsFor.parties,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "open-door",
    name: "Open Door",
    occasion: "housewarmings",
    languages: ["english", "hindi", "marathi"],
    style: "Traditional",
    fields: fieldsFor.housewarmings,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "first-chai",
    name: "First Chai",
    occasion: "housewarmings",
    languages: ["english", "marathi"],
    style: "Playful",
    fields: fieldsFor.housewarmings,
    photos: ["one"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "years-together",
    name: "Years Together",
    occasion: "anniversaries",
    languages: ["english", "hindi"],
    style: "Elegant",
    fields: fieldsFor.anniversaries,
    photos: ["one", "each"],
    placeholder: true,
  },
  {
    ...empty,
    slug: "garden-swing",
    name: "Garden Swing",
    occasion: "anniversaries",
    languages: ["english", "hindi", "marathi"],
    style: "Floral",
    fields: fieldsFor.anniversaries,
    photos: ["one", "each"],
    placeholder: true,
  },
];

export const templateOf = (slug: string | null | undefined) => templates.find((t) => t.slug === slug);

/** The three on the homepage. The first is the largest. */
export const featured = ["marigold-morning", "two-rings", "paper-garlands"].map((slug) => templateOf(slug)!);

/** Three others for a template's page: the same occasion first, then the same style. */
export const related = (t: Template) => {
  const near = (o: Template) => (o.occasion === t.occasion ? 2 : 0) + (o.style === t.style ? 1 : 0);
  return templates
    .filter((o) => o !== t)
    .sort((a, b) => near(b) - near(a))
    .slice(0, 3);
};

/** A template's video, for the parts that show one. */
export const videoOf = (t: Template): Video => ({ title: t.name, src: t.video, poster: t.poster });

export const priceOf = (t: Template) => (t.price === null ? null : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(t.price));
