import type { OccasionSlug } from "./occasions";

/**
 * How a template uses the customer's own photos. They are always optional.
 *
 *   ["each"]          a portrait of each of the two people
 *   ["one"]           one photo: of the couple, the birthday star, the family or home, or the party
 *   ["each", "one"]   the customer can choose. The first one is what they see first
 *   []                no photos. Create then shows only the names
 *
 * "each" is only for occasions with two people: weddings, engagements and anniversaries.
 * The shape of the frames belongs to the occasion, and is drawn in components/create/photos/frames.ts.
 */
export type Way = "each" | "one";

/** Whose photo it is. A photo always stays with its person, whatever is changed around it. */
export type Seat = "first" | "second" | "pair" | "star" | "home" | "party";

/** Whose photo the one photo is. */
export const oneSeat: Record<OccasionSlug, Seat> = {
  weddings: "pair",
  engagements: "pair",
  anniversaries: "pair",
  birthdays: "star",
  housewarmings: "home",
  parties: "party",
};
