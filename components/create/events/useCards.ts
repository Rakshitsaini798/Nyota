import { type RefObject, useLayoutEffect, useRef } from "react";
import { type Aim, follow } from "../chapters/useUnfold";
import { TOUCH } from "../useMedia";

/**
 * What happens when another card opens: it gets the focus, and the page moves along until it is in sight. `open` is the
 * card, "" when all are folded, and null while the chapter is. A card that opens because a picture was tapped has no `aim`:
 * then the customer is still choosing, and nothing may move away from under the finger.
 */
export function useCards(list: RefObject<HTMLElement | null>, open: string | null, aimRef: RefObject<Aim>) {
  const shown = useRef(open);
  useLayoutEffect(() => {
    const was = shown.current;
    shown.current = open;
    if (open === was || open === null || was === null) return;
    const target = aimRef.current;
    aimRef.current = null;
    if (!open || !target) return;
    const card = list.current!.querySelector<HTMLElement>(`[data-event="${open}"]`)!;
    const field = target.field ? card.querySelector<HTMLElement>(target.field) : matchMedia(TOUCH).matches ? null : card.querySelector<HTMLElement>("input.fill");
    (field || card.querySelector<HTMLElement>("h3"))!.focus({ preventScroll: true });

    // Where it will be when the cards above it are folded
    const all = [...list.current!.children] as HTMLElement[];
    const gap = parseFloat(getComputedStyle(list.current!).rowGap) || 0;
    const folded = (li: HTMLElement) => li.offsetHeight - (li.querySelector<HTMLElement>(".event-page")?.offsetHeight ?? 0);
    const at = all.indexOf(card.parentElement!);
    let top = all[0].getBoundingClientRect().top;
    const lines = all.slice(0, at).map((li) => {
      const line = top;
      top += folded(li) + gap;
      return line;
    });
    const fold = card.querySelector<HTMLElement>(".event-page")!;
    const full = card.querySelector<HTMLElement>(".event-body")!.offsetHeight;
    return follow([...lines, top], folded(all[at]) + full, fold, full);
  }, [list, open, aimRef]);
}
