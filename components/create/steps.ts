import type { EventFieldId, FieldId } from "@/content/fields";

/** The three steps of Create. The template is chosen before them, on the Templates page. */
export const steps = [
  { slug: "details", name: "Details" },
  { slug: "preview", name: "Preview" },
  { slug: "review", name: "Review" },
] as const;
export type Step = (typeof steps)[number]["slug"];

/** The address of a step. It holds the template and the step, and never anything the customer typed. */
export const addressOf = (template: string, step: Step = "details") => {
  const params = new URLSearchParams({ template });
  // The first step goes without its name, so links to /create?template=... stay short
  if (step !== "details") params.set("step", step);
  return `/create?${params}`;
};

/** The Templates page, for everyone who is on the way to Create. It then says so in its heading. */
export const choosing = {
  /** From "Create your video". */
  begin: "/templates?to=begin",
  /** From "Change design". Everything that was typed stays. */
  change: "/templates?to=change",
  /** From a link to a template that does not exist. */
  again: "/templates?to=again",
} as const;

/** The designs that show several events in one video. */
export const allEvents = "/templates?events=all";
/** "Change design" shows the designs that fit first: those for several events once there is more than one. */
export const changeFor = (events: number) => (events > 1 ? `${choosing.change}&events=all` : choosing.change);

/** What "Edit" can go straight to: a field, or one of the events. */
export type Spot = FieldId | "photos" | "language" | "from" | { event: string; field?: EventFieldId };
/** Opens a step, and the field to go straight to after "Edit". */
export type Go = (step: Step, field?: Spot) => void;
