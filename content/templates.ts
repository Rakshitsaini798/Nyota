import { type Field, usual } from "./fields";
import type { Language } from "./languages";
import { occasionOf, type OccasionSlug } from "./occasions";
import type { Way } from "./photos";
import type { Video } from "./videos";

/**
 * Every template on the site. All pages read from this one list, so adding an entry
 * here adds it to the gallery, its event, its own page and the Create page.
 * Every video is made for phones: 1080 x 1920 pixels, or the same shape in another size.
 *
 *   slug       its web address: /templates/marigold-morning
 *   occasion   the event it is made for, or "all" for a design that shows several events in one video
 *   events     the most events it can show
 *   languages  the languages it can be made in
 *   video      the file, for example "/videos/marigold-morning.mp4". Empty until you have it
 *   poster     a still picture shown while the video loads (optional)
 *   scenes     pictures from the video for its page, for example "/videos/marigold-1.jpg"
 *   fields     what the customer can change besides the events. `usual` is the usual list
 *   photos     how it uses the customer's own photos: a portrait of each, one photo, or none (content/photos.ts)
 *   price      in rupees. Nothing is shown while it is null
 *
 * Delete `placeholder: true` once a template has its real name.
 *
 * TO CONFIRM: `events` of every template. For now it is 1 for the designs of one event (ONE below) and 4 for the
 * "All events" designs (SEVERAL). `photos` is a placeholder too: every design starts with two portraits.
 */
export type Template = {
  slug: string;
  name: string;
  occasion: OccasionSlug | "all";
  events: number;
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

/** TO CONFIRM: the most events in one video. */
const ONE = 1;
const SEVERAL = 4;

/** The parts that are still the same for every template. */
const one = { events: ONE, video: "", poster: "", scenes: ["", "", ""], fields: usual, photos: ["each", "one"] as Way[], price: null, placeholder: true as const };
const several = { ...one, occasion: "all" as const, events: SEVERAL };

export const templates: Template[] = [
  { ...one, slug: "marigold-morning", name: "Marigold Morning", occasion: "weddings", languages: ["english", "hindi", "marathi"], style: "Floral", video: "/videos/marigold-morning.mp4" },
  { ...one, slug: "palace-courtyard", name: "Palace Courtyard", occasion: "weddings", languages: ["english", "hindi"], style: "Traditional" },
  { ...one, slug: "two-rings", name: "Two Rings", occasion: "engagements", languages: ["english", "hindi"], style: "Elegant" },
  { ...one, slug: "rose-letter", name: "Rose Letter", occasion: "engagements", languages: ["english", "marathi"], style: "Floral" },
  { ...one, slug: "turmeric-petals", name: "Turmeric Petals", occasion: "haldi", languages: ["english", "hindi", "marathi"], style: "Floral" },
  { ...one, slug: "golden-bowl", name: "Golden Bowl", occasion: "haldi", languages: ["english", "marathi"], style: "Playful" },
  { ...one, slug: "velvet-evening", name: "Velvet Evening", occasion: "receptions", languages: ["english", "hindi", "marathi"], style: "Elegant" },
  { ...one, slug: "first-dance", name: "First Dance", occasion: "receptions", languages: ["english", "hindi"], style: "Modern" },
  { ...several, slug: "garland-of-days", name: "Garland of Days", languages: ["english", "hindi", "marathi"], style: "Floral" },
  { ...several, slug: "days-of-gold", name: "Days of Gold", languages: ["english", "hindi", "marathi"], style: "Traditional" },
];

export const templateOf = (slug: string | null | undefined) => templates.find((t) => t.slug === slug);

/** Made for several events in one video. */
export const isSeveral = (t: Template) => t.events > 1;
/** The name of its event, or "All events". */
export const madeFor = (t: Template) => (t.occasion === "all" ? "All events" : occasionOf(t.occasion).name);
/** "One event", or "Up to 4 events in one video". */
export const roomOf = (t: Template) => (isSeveral(t) ? `Up to ${t.events} events in one video` : "One event");

/** The three on the homepage. The first is the largest. */
export const featured = ["marigold-morning", "two-rings", "garland-of-days"].map((slug) => templateOf(slug)!);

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
