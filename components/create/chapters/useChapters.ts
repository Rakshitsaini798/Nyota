import { type ChapterId, chaptersFor } from "@/content/chapters";
import type { Template } from "@/content/templates";
import { countPhotos, type Draft, draftNow, photoProblem, photosIn, problemWith, saveDraft } from "../draft";

/**
 * The chapters of this template, which one is open, and how far each one is.
 *   done  nothing is missing, and the customer has filled it in or gone past it
 *   begun something is still missing in a chapter the customer has already been in
 */
export function useChapters(template: Template, draft: Draft) {
  const list = chaptersFor(template.occasion, !!template.photos).map((chapter) => {
    const fields = template.fields.filter((f) => f.group === chapter.id);
    const photos = chapter.id === "photos";
    const wrong = photos ? !!photoProblem(template, draft) : fields.some((f) => problemWith(f, draft.details[f.id]));
    const said = photos ? countPhotos(photosIn(template, draft)) > 0 : fields.some((f) => draft.details[f.id]?.trim());
    const known = said || draft.seen.includes(chapter.id);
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
      saveDraft({ open: id ?? "none", seen: open && !seen.includes(open.id) ? [...seen, open.id] : seen });
    },
  };
}
export type Chapters = ReturnType<typeof useChapters>;
export type ChapterNow = Chapters["list"][number];
