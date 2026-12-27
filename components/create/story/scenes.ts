import { inOrder } from "@/content/events";
import { isSeveral, type Template } from "@/content/templates";
import { callEvent, type Draft } from "../draft";

/** The first and the last scene. The ones between them have the ids of their events. */
export const OPENING = "opening";
export const CLOSING = "closing";

/** With several events the sample is a short story. With one it stays a single invitation. */
export const isStory = (t: Template, d: Draft) => d.events.length > 1 || (!d.events.length && isSeveral(t));

/** The scenes in order. The events are always in the order of their days here, also while their cards still wait to be sorted. */
export const scenesOf = (d: Draft) => [
  { id: OPENING, name: "Opening", event: null },
  ...inOrder(d.events).map((event) => ({ id: event.id, name: callEvent(event), event })),
  { id: CLOSING, name: "Closing", event: null },
];
