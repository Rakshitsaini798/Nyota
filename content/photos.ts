/**
 * How a template uses the customer's own photos.
 *
 *   min     how many it needs. 0 means photos are optional
 *   frames  one entry for each place a photo can stand in, so their number is the most it can take
 *
 * A frame has a form ("arch" is the lobed arch of the homepage, "straight" a picture, "round" a circle)
 * and the shape of its opening, width to height. Photos are always cut to that shape.
 * A template that does not use photos has `photos: null`, and Create then leaves the chapter out.
 */
export type Frame = { form: "arch" | "straight" | "round"; ratio: "3:4" | "4:5" | "1:1" | "4:3" };
export type PhotoSetting = { min: number; frames: Frame[]; placeholder?: true };

const arch: Frame = { form: "arch", ratio: "3:4" };
const tall: Frame = { form: "straight", ratio: "4:5" };
const square: Frame = { form: "straight", ratio: "1:1" };
const round: Frame = { form: "round", ratio: "1:1" };

/**
 * TO CONFIRM: every template takes up to four optional photos for now. Once a template has its real
 * video, give it its own entry instead: { min: 1, frames: [arch, square] }
 */
export const photosToConfirm = {
  arches: { min: 0, frames: [arch, square, square, arch], placeholder: true },
  pictures: { min: 0, frames: [tall, square, square, tall], placeholder: true },
  rounds: { min: 0, frames: [round, round, round, round], placeholder: true },
} satisfies Record<string, PhotoSetting>;
