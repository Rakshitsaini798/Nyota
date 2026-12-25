"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import type { FieldId } from "@/content/fields";
import { templateOf } from "@/content/templates";
import { DetailsStep } from "./DetailsStep";
import { languageFor, problemsIn, saveDraft, useDraft } from "./draft";
import { PreviewStep } from "./PreviewStep";
import { Progress } from "./Progress";
import { ReviewStep } from "./ReviewStep";
import { addressOf, type Step, steps } from "./steps";
import { TemplateStep } from "./TemplateStep";

/** The four steps. The address says which one is open, so the back button moves one step at a time. */
export function Create() {
  const params = useSearchParams();
  const draft = useDraft();
  const asked = params.get("template");
  const template = templateOf(asked);
  const ready = !!template && !problemsIn(template, draft.details).length;

  const wanted = steps.find((s) => s.slug === (params.get("step") ?? "details"))?.slug ?? "details";
  const step: Step = !template ? "template" : ready || wanted === "template" ? wanted : "details";

  /** A field to go straight to, after "Edit" in the review. */
  const jump = useRef<FieldId | "language" | null>(null);
  const goTo = useCallback(
    (next: Step, slug = template?.slug, field: FieldId | "language" | null = null) => {
      jump.current = field;
      history.pushState(null, "", addressOf(slug, next));
    },
    [template?.slug],
  );

  // An address for a step that cannot be shown yet becomes the address of the one that is
  useEffect(() => {
    if (template && wanted !== step) history.replaceState(null, "", addressOf(template.slug, step));
  }, [template, wanted, step]);

  useEffect(() => {
    if (template) saveDraft({ template: template.slug });
  }, [template]);

  // A new step starts at its top, with the keyboard and screen readers on its heading
  const box = useRef<HTMLDivElement>(null);
  const shown = useRef(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    scrollTo({ top: 0, behavior: "instant" });
    const field = jump.current && box.current?.querySelector<HTMLElement>(`[name="${jump.current}"]:not([type="radio"]:not(:checked))`);
    jump.current = null;
    if (field) {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center", behavior: "instant" });
    } else box.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  }, [step]);

  return (
    <>
      <Progress step={step} ready={ready} chosen={!!template} go={goTo} />
      <div key={step} ref={box} className="step">
        {(step === "template" || !template) && <TemplateStep chosen={template?.slug ?? draft.template} missing={!!asked && !template} choose={(slug) => goTo("details", slug)} />}
        {step === "details" && template && <DetailsStep template={template} draft={draft} language={languageFor(template, draft)} go={goTo} />}
        {step === "preview" && template && <PreviewStep template={template} draft={draft} language={languageFor(template, draft)} go={goTo} />}
        {step === "review" && template && <ReviewStep template={template} draft={draft} language={languageFor(template, draft)} go={goTo} />}
      </div>
    </>
  );
}
