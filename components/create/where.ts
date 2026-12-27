import { useSearchParams } from "next/navigation";
import { templateOf } from "@/content/templates";
import { begun, photoProblem, problemsIn, useDraft } from "./draft";
import { addressOf, type Step, steps } from "./steps";

/**
 * Where the customer is on the Create page. The address says which step is open, so the browser's
 * back button moves one step at a time, and what this tab remembers says how far they may go.
 * Both the page and the steps in the header read it here.
 */
export function useWhere() {
  const params = useSearchParams();
  const draft = useDraft();
  const asked = params.get("template");
  /** The template in the address. */
  const named = templateOf(asked);
  // Without one, the invitation that was begun earlier in this tab can go on
  const template = named ?? (begun(draft) ? templateOf(draft.template) : undefined);
  const ready = !!template && !problemsIn(template, draft.details).length && !photoProblem(template, draft);
  const wanted = steps.find((s) => s.slug === params.get("step"))?.slug;
  const step: Step = (ready && named && wanted) || "details";
  return {
    draft,
    template,
    step,
    /** The last step that can be opened now: 0 is the first. */
    reach: ready ? steps.length - 1 : 0,
    /** No template in the address, so there is no step to show. */
    lost: !named,
    /** The address asks for a template that does not exist. */
    missing: !!asked && !named,
    /** The right address, where the one that was opened asks for a step that cannot be shown. */
    better: named && params.get("step") && wanted !== step ? addressOf(named.slug, step) : null,
  };
}
