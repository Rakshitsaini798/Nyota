import { useEffect, useRef } from "react";
import { type Draft, draftNow, saveDraft } from "./draft";

/** A chapter, and the event whose card is open in it, as they are kept in the browser's history. Never anything that was typed. */
type Turn = Pick<Draft, "open" | "card">;

/**
 * Phones show one chapter at a time, so there the back button goes back one: to the chapter, or the event, before it.
 * Returns what every turn has to go through. `shown` is what is on the screen now, and `before` runs with the card when "back" is about to turn.
 */
export function useTurns(on: boolean, shown: Turn, before: (card: string) => void) {
  const ready = useRef(before);
  useEffect(() => {
    ready.current = before;
  });
  useEffect(() => {
    if (!on) return;
    const back = (e: PopStateEvent) => {
      const turn: Turn | undefined = e.state?.turn;
      if (!turn || (turn.open === draftNow().open && turn.card === draftNow().card)) return;
      ready.current(turn.card);
      saveDraft({ open: turn.open, card: turn.card });
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, [on]);

  /** Remembers where the customer is before they go on. */
  const leaving = () => {
    if (on) history.replaceState({ ...history.state, turn: shown }, "");
  };
  return {
    leaving,
    turn: (go: () => void) => {
      leaving();
      go();
      if (!on) return;
      const { open, card } = draftNow();
      if (open !== shown.open || card !== shown.card) history.pushState({ turn: { open, card } }, "");
    },
  };
}
