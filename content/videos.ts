/**
 * Every video on the site.
 *
 * To make a video appear: put the file in public/videos/ and set its `src`,
 * for example  src: "/videos/hero.mp4". That is all that is needed.
 *
 * `poster` is optional: a still shown while the video loads.
 * `ratio` is "9:16" (upright) or "16:9" (wide) and reserves the right space.
 * A template is any entry with an `occasion`; add an entry to add a template.
 * Delete `placeholder: true` once a template has its real name.
 */
export type Occasion = "Weddings" | "Engagements" | "Birthdays" | "Parties" | "Housewarmings" | "Anniversaries";

export type Video = {
  id: string;
  title: string;
  occasion: Occasion | null;
  src: string;
  poster: string;
  ratio: "9:16" | "16:9";
  placeholder?: true;
};

export const videos = {
  hero: { id: "hero", title: "Hero video", occasion: null, src: "", poster: "", ratio: "9:16" },
  personalise: {
    id: "personalise",
    title: "Personalised video",
    occasion: null,
    src: "",
    poster: "",
    ratio: "9:16",
  },
} satisfies Record<string, Video>;

export const templates: (Video & { occasion: Occasion })[] = [
  {
    id: "template-1",
    title: "Marigold Morning",
    occasion: "Weddings",
    src: "",
    poster: "",
    ratio: "9:16",
    placeholder: true,
  },
  {
    id: "template-2",
    title: "Two Rings",
    occasion: "Engagements",
    src: "",
    poster: "",
    ratio: "9:16",
    placeholder: true,
  },
  {
    id: "template-3",
    title: "Paper Garlands",
    occasion: "Birthdays",
    src: "",
    poster: "",
    ratio: "16:9",
    placeholder: true,
  },
  {
    id: "template-4",
    title: "Evening Lights",
    occasion: "Parties",
    src: "",
    poster: "",
    ratio: "16:9",
    placeholder: true,
  },
  {
    id: "template-5",
    title: "Open Door",
    occasion: "Housewarmings",
    src: "",
    poster: "",
    ratio: "9:16",
    placeholder: true,
  },
  {
    id: "template-6",
    title: "Years Together",
    occasion: "Anniversaries",
    src: "",
    poster: "",
    ratio: "9:16",
    placeholder: true,
  },
];

/** The three on the homepage. The first is the largest, so it should be a wide one. */
export const featured = ["template-4", "template-1", "template-2"].map((id) => templates.find((t) => t.id === id)!);
