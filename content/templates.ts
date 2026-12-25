import { type Field, fieldsFor } from "./fields";
import type { Language } from "./languages";
import type { OccasionSlug } from "./occasions";
import type { Video } from "./videos";

/**
 * Every template on the site. All pages read from this one list, so adding an entry
 * here adds it to the gallery, its occasion, its own page and the Create page.
 *
 *   slug       its web address: /templates/marigold-morning
 *   languages  the languages it can be made in
 *   shape      "9:16" is upright, "16:9" is wide
 *   video      the file, for example "/videos/marigold-morning.mp4". Empty until you have it
 *   poster     a still picture shown while the video loads (optional)
 *   scenes     pictures from the video for its page, for example "/videos/marigold-1.jpg"
 *   fields     what the customer can change. fieldsFor.weddings is the usual wedding list
 *   price      in rupees. Nothing is shown while it is null
 *
 * Delete `placeholder: true` once a template has its real name.
 */
export type Template = {
  slug: string;
  name: string;
  occasion: OccasionSlug;
  languages: Language[];
  style: Style;
  shape: Video["ratio"];
  video: string;
  poster: string;
  scenes: string[];
  fields: Field[];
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
    shape: "9:16",
    fields: fieldsFor.weddings,
    placeholder: true,
  },
  {
    ...empty,
    slug: "palace-courtyard",
    name: "Palace Courtyard",
    occasion: "weddings",
    languages: ["english", "hindi"],
    style: "Traditional",
    shape: "16:9",
    fields: fieldsFor.weddings,
    placeholder: true,
  },
  {
    ...empty,
    slug: "two-rings",
    name: "Two Rings",
    occasion: "engagements",
    languages: ["english", "hindi"],
    style: "Elegant",
    shape: "9:16",
    fields: fieldsFor.engagements,
    placeholder: true,
  },
  {
    ...empty,
    slug: "rose-letter",
    name: "Rose Letter",
    occasion: "engagements",
    languages: ["english", "marathi"],
    style: "Floral",
    shape: "9:16",
    fields: fieldsFor.engagements,
    placeholder: true,
  },
  {
    ...empty,
    slug: "paper-garlands",
    name: "Paper Garlands",
    occasion: "birthdays",
    languages: ["english", "hindi", "marathi"],
    style: "Playful",
    shape: "16:9",
    fields: fieldsFor.birthdays,
    placeholder: true,
  },
  {
    ...empty,
    slug: "candle-count",
    name: "Candle Count",
    occasion: "birthdays",
    languages: ["english", "hindi"],
    style: "Modern",
    shape: "9:16",
    fields: fieldsFor.birthdays,
    placeholder: true,
  },
  {
    ...empty,
    slug: "evening-lights",
    name: "Evening Lights",
    occasion: "parties",
    languages: ["english", "hindi"],
    style: "Modern",
    shape: "16:9",
    fields: fieldsFor.parties,
    placeholder: true,
  },
  {
    ...empty,
    slug: "dhol-night",
    name: "Dhol Night",
    occasion: "parties",
    languages: ["english", "hindi", "marathi"],
    style: "Traditional",
    shape: "9:16",
    fields: fieldsFor.parties,
    placeholder: true,
  },
  {
    ...empty,
    slug: "open-door",
    name: "Open Door",
    occasion: "housewarmings",
    languages: ["english", "hindi", "marathi"],
    style: "Traditional",
    shape: "9:16",
    fields: fieldsFor.housewarmings,
    placeholder: true,
  },
  {
    ...empty,
    slug: "first-chai",
    name: "First Chai",
    occasion: "housewarmings",
    languages: ["english", "marathi"],
    style: "Playful",
    shape: "16:9",
    fields: fieldsFor.housewarmings,
    placeholder: true,
  },
  {
    ...empty,
    slug: "years-together",
    name: "Years Together",
    occasion: "anniversaries",
    languages: ["english", "hindi"],
    style: "Elegant",
    shape: "9:16",
    fields: fieldsFor.anniversaries,
    placeholder: true,
  },
  {
    ...empty,
    slug: "garden-swing",
    name: "Garden Swing",
    occasion: "anniversaries",
    languages: ["english", "hindi", "marathi"],
    style: "Floral",
    shape: "9:16",
    fields: fieldsFor.anniversaries,
    placeholder: true,
  },
];

export const templateOf = (slug: string | null | undefined) => templates.find((t) => t.slug === slug);

/** The three on the homepage. The first is the largest, so it should be a wide one. */
export const featured = ["evening-lights", "marigold-morning", "two-rings"].map((slug) => templateOf(slug)!);

/** Three others for a template's page: the same occasion first, then the same style. One wide and two upright, if there are, to fill a row. */
export const related = (t: Template) => {
  const near = (o: Template) => (o.occasion === t.occasion ? 2 : 0) + (o.style === t.style ? 1 : 0);
  const others = templates.filter((o) => o !== t).sort((a, b) => near(b) - near(a));
  const row = [...others.filter((o) => o.shape === "16:9").slice(0, 1), ...others.filter((o) => o.shape === "9:16").slice(0, 2)];
  return row.length === 3 ? row : others.slice(0, 3);
};

export const shapes = [
  { slug: "upright", ratio: "9:16", name: "Upright", use: "Fills a phone screen, for WhatsApp and Instagram Stories." },
  { slug: "wide", ratio: "16:9", name: "Wide", use: "Fits a television or laptop, and plays sideways on a phone." },
] as const;
export const shapeOf = (t: Template) => shapes.find((s) => s.ratio === t.shape)!;

/** A template's video, for VideoSlot. */
export const videoOf = (t: Template): Video => ({ title: t.name, src: t.video, poster: t.poster, ratio: t.shape });

export const priceOf = (t: Template) => (t.price === null ? null : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(t.price));
