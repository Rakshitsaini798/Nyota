/**
 * How a template uses the customer's own photos. They are always optional.
 *
 *   ["each"]          a portrait of each of the two people
 *   ["one"]           one photo of the couple together
 *   ["each", "one"]   the customer can choose. The first one is what they see first
 *   []                no photos. Create then shows only the names
 *
 * A haldi can also be for one person. Then there is one name, and one portrait.
 * The frames are drawn in components/create/photos/frames.ts.
 */
export type Way = "each" | "one";

/** Whose photo it is. A photo always stays with its person, whatever is changed around it. */
export type Seat = "first" | "second" | "pair";
