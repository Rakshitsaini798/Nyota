import type { Event } from "@/content/events";
import { type Draft, problemsOf, saveDraft } from "../draft";

/** The cards of "Your events": which one is open, and where "Next" leads from it. */
export function useEvents(draft: Draft) {
  const { events, card } = draft;
  const unfinished = (e: Event) => problemsOf(e).length > 0;
  // Without a choice of the customer the first one that still needs something is open
  const open = card === "none" ? null : (events.find((e) => e.id === card) ?? events.find(unfinished) ?? null);
  const at = open ? events.indexOf(open) : -1;
  // From a finished card also back to an earlier one that was skipped. From one that is not, only onward, so nobody goes in circles
  const after = events.slice(at + 1).find(unfinished) ?? (open && !unfinished(open) ? events.slice(0, at).find(unfinished) : undefined);
  return {
    open,
    after: after ?? null,
    turnTo: (id: string | null) => saveDraft({ card: id ?? "none" }),
  };
}
export type Cards = ReturnType<typeof useEvents>;
