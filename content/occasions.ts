/**
 * The four events, in the order of the folding invitation on the homepage.
 * `line` is the short text on the homepage panels, `intro` opens the event's own page
 * and `about` is what Google and link previews show for it.
 */
export const occasions = [
  {
    slug: "weddings",
    name: "Weddings",
    one: "Wedding",
    line: "The day everyone has been waiting for.",
    intro: "One video for the whole guest list, with both names and both families in it, and the day, the time and the place.",
    about: "Wedding invitation videos with both names, both families, the date and the venue. Made to share on WhatsApp and Instagram.",
  },
  {
    slug: "engagements",
    name: "Engagements",
    one: "Engagement",
    line: "Two families, one ring ceremony.",
    intro: "Tell everyone when the rings are being exchanged, and where to be. Name both families too, if you like.",
    about: "Engagement and ring ceremony invitation videos. Add both names, the date and the venue, then share with both families.",
  },
  {
    slug: "haldi",
    name: "Haldi",
    one: "Haldi",
    line: "Turmeric, marigolds and laughter.",
    intro: "Call everyone close to the haldi. Invite for the two of you together, or for one of you, if each family holds its own.",
    about: "Haldi ceremony invitation videos, for the couple or for one of them. Add the names, the date and the venue, and send it to family and friends.",
  },
  {
    slug: "receptions",
    name: "Receptions",
    one: "Reception",
    line: "An evening with everyone you love.",
    intro: "For the evening when everyone comes to wish you well. Tell your guests when it starts and where the lights are on.",
    about: "Wedding reception invitation videos with both names, the date, the time and the venue. Made to share on WhatsApp and Instagram.",
  },
] as const;

export type Occasion = (typeof occasions)[number];
export type OccasionSlug = Occasion["slug"];

export const occasionOf = (slug: OccasionSlug) => occasions.find((o) => o.slug === slug)!;

/** The last panel of the folding invitation, and the quiet line in the menu and on /occasions. Nothing leads there yet. */
export const soon = { name: "Coming soon", line: "Birthdays, parties and more", more: "More celebrations coming soon" } as const;

/** Pages and templates that were on the website before. Their addresses lead to /occasions (next.config.ts). */
export const gone = {
  occasions: ["birthdays", "parties", "housewarmings", "anniversaries"],
  templates: ["paper-garlands", "candle-count", "evening-lights", "dhol-night", "open-door", "first-chai", "years-together", "garden-swing"],
};
