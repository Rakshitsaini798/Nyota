import { useState } from "react";
import type { ChapterId } from "@/content/chapters";
import type { Event } from "@/content/events";
import type { Draft } from "../draft";
import type { Step } from "../steps";
import { CLOSING, OPENING } from "./scenes";

/**
 * Which scene of the sample is shown. The customer can turn to any of them, and whatever they fill in next shows
 * its own scene again: names and photos the opening, an event its scene, and the note the closing.
 */
export function useScene(step: Step, draft: Draft, chapter: ChapterId | undefined, card: Event | null, field: string) {
  const own = { names: OPENING, events: card?.id, note: CLOSING };
  const wanted = step !== "details" ? OPENING : chapter && own[chapter];
  const about = step !== "details" ? "" : JSON.stringify(chapter === "events" ? card : [draft.details, draft.photos, draft.turned, draft.way]);
  const cue = [step, wanted, field, about].join("\n");
  const [scene, setScene] = useState(wanted ?? OPENING);
  const [last, setLast] = useState(cue);
  if (last !== cue) {
    setLast(cue);
    if (wanted) setScene(wanted);
  }
  return [scene, setScene] as const;
}
