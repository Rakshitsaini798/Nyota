/**
 * The six occasions, in the order of the folding invitation.
 * `line` is the short text on the homepage panels, `intro` opens the occasion's own page
 * and `about` is what Google and link previews show for it.
 */
export const occasions = [
  {
    slug: "weddings",
    name: "Weddings",
    one: "Wedding",
    line: "From the haldi to the reception.",
    intro: "One video for the whole guest list, from the haldi to the reception. Both names and both families have their place in it.",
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
    slug: "birthdays",
    name: "Birthdays",
    one: "Birthday",
    line: "From the first to the sixtieth.",
    intro: "For a first birthday or a sixtieth. Add a name, an age if you want it shown, and where the cake will be cut.",
    about: "Birthday invitation videos for children and grown-ups. Add the name, age, date and venue, and send it to your guests.",
  },
  {
    slug: "parties",
    name: "Parties",
    one: "Party",
    line: "Diwali nights and reunions.",
    intro: "Diwali evenings, reunions and dinners at home. Give the party a name and tell people when to arrive.",
    about: "Party invitation videos for Diwali evenings, reunions and get-togethers. Add your party's name, the date and the place.",
  },
  {
    slug: "housewarmings",
    name: "Housewarmings",
    one: "Housewarming",
    line: "Griha pravesh, and the first chai.",
    intro: "Call family and neighbours to the griha pravesh. The new address is in the video, so nobody loses their way.",
    about: "Housewarming and griha pravesh invitation videos. Add your family's name, the date, the time and your new address.",
  },
  {
    slug: "anniversaries",
    name: "Anniversaries",
    one: "Anniversary",
    line: "One year together, or fifty.",
    intro: "One year together, or fifty. Add both names and the years, and tell everyone where to meet.",
    about: "Anniversary invitation videos. Add both names, the years together, the date and the venue, and share it with everyone.",
  },
] as const;

export type Occasion = (typeof occasions)[number];
export type OccasionSlug = Occasion["slug"];

export const occasionOf = (slug: OccasionSlug) => occasions.find((o) => o.slug === slug)!;
