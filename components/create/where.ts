import { useSearchParams } from "next/navigation";
import { templateOf } from "@/content/templates";
import { problemsIn, useDraft } from "./draft";
import { type Step, steps } from "./steps";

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
  const wanted: Step = steps.find((s) => s.slug === (params.get("step") ?? "details"))?.slug ?? "details";
  // On the first step, the one chosen earlier in this tab counts too
  const template = named ?? templateOf(draft.template);
  const ready = !!template && !problemsIn(template, draft.details).length;
  const step: Step = !named ? "template" : ready || wanted === "template" ? wanted : "details";
  return {
    draft,
    template,
    step,
    /** The last step that can be opened now: 0 is the first. */
    reach: !template ? 0 : ready ? 3 : 1,
    /** The address asks for a template that does not exist. */
    missing: !!asked && !named,
    /** The address asks for a step that cannot be shown yet. */
    early: !!named && wanted !== step,
  };
}
