import { type ChapterId, chapters } from "@/content/chapters";
import { eventBegun } from "@/content/events";
import type { Template } from "@/content/templates";
import { aloneIn, type Draft, draftNow, fieldsOf, overBy, photosIn, problemsOf, problemWith, roleOf, saveDraft } from "../draft";

/**
 * The chapters of "Details", which one is open, and how far each one is.
 *   done  nothing is missing, and the customer has filled it in or gone past it
 *   begun something is still missing in a chapter the customer has already been in
 */
export function useChapters(template: Template, draft: Draft) {
  const alone = aloneIn(template, draft);
  const list = chapters.map((c) => {
    // A haldi for one of the two
    const chapter = c.id === "names" && alone ? { ...c, title: ["The", roleOf(template, draft, alone).toLowerCase()], line: "Add the name." } : c;
    const events = c.id === "events";
    const fields = fieldsOf(template, draft).filter((f) => f.group === c.id);
    const wrong = events ? !draft.events.length || overBy(template, draft) > 0 || draft.events.some((e) => problemsOf(e).length) : fields.some((f) => problemWith(f, draft.details[f.id]));
    const said = events ? draft.events.some(eventBegun) : fields.some((f) => draft.details[f.id]?.trim()) || (c.id === "names" && photosIn(template, draft).length > 0);
    const known = said || draft.seen.includes(c.id);
    return { ...chapter, fields, wrong, said, done: !wrong && known, begun: wrong && known };
  });
  const asked = list.find((c) => c.id === draft.open);
  const open = draft.open === "none" ? null : (asked ?? list.find((c) => !c.done) ?? null);
  const after = open && [...list.slice(list.indexOf(open) + 1), ...list].find((c) => !c.done && c !== open);
  return {
    list,
    open,
    /** Where "Next" leads: the following chapter that is not finished yet, or else an earlier one. */
    after: after ?? null,
    done: list.every((c) => c.done),
    turnTo: (id: ChapterId | null) => {
      const { seen } = draftNow();
      // The events are folded behind the customer. When they come back, the first one that still needs something is open, or none
      saveDraft({ open: id ?? "none", card: "", seen: open && !seen.includes(open.id) ? [...seen, open.id] : seen });
    },
  };
}
export type Chapters = ReturnType<typeof useChapters>;
export type ChapterNow = Chapters["list"][number];
