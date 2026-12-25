"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FieldId } from "@/content/fields";
import type { OccasionSlug } from "@/content/occasions";
import { templateOf, templates } from "@/content/templates";
import { arrange } from "./arrange";
import { Bar } from "./Bar";
import { DetailsStep } from "./DetailsStep";
import { Dock } from "./Dock";
import { languageFor, problemsIn, saveDraft, useDraft, useDraftRead } from "./draft";
import { PreviewStep } from "./PreviewStep";
import { ReviewStep } from "./ReviewStep";
import { Stage, type StageProps, type View } from "./Stage";
import { addressOf, type Go, type Step, steps } from "./steps";
import { TemplateStep } from "./TemplateStep";
import { Wait } from "./Wait";

export const Create = () => (useDraftRead() ? <Studio /> : <Wait />);

/**
 * The studio: a row with the four steps, the step itself, and the large preview beside it.
 * The address says which step is open, so the browser's back button moves one step at a time.
 */
function Studio() {
  const params = useSearchParams();
  const draft = useDraft();
  const form = useId();
  const asked = params.get("template");
  const wantedTemplate = templateOf(asked);
  const ready = !!wantedTemplate && !problemsIn(wantedTemplate, draft.details).length;

  const wanted = steps.find((s) => s.slug === (params.get("step") ?? "details"))?.slug ?? "details";
  const step: Step = !wantedTemplate ? "template" : ready || wanted === "template" ? wanted : "details";

  const [occasion, setOccasion] = useState<OccasionSlug | "">("");
  const places = useMemo(() => arrange(templates.filter((t) => !occasion || t.occasion === occasion)), [occasion]);
  // Until something is chosen, the first one is on show, so there is always a video to look at and a button to press
  const template = wantedTemplate ?? templateOf(draft.template) ?? (places.find((p) => p.template.shape === "9:16") ?? places[0]).template;
  const language = languageFor(template, draft);

  /** The customer has pressed the button under the form, so every empty field may now be pointed out. */
  const [tried, setTried] = useState(false);
  const wrong = problemsIn(template, draft.details).length;

  // The video first. The card takes over with the first word, unless the customer has picked one of the two for this step
  const [picked, setPicked] = useState<{ step: Step; view: View } | null>(null);
  const typed = template.fields.some((f) => draft.details[f.id]?.trim());
  const view: View = step === "template" ? "video" : picked?.step === step ? picked.view : step !== "details" || typed ? "card" : "video";

  /** A field to go straight to, after "Edit". */
  const jump = useRef<FieldId | "language" | null>(null);
  const go: Go = (next, slug = wantedTemplate?.slug, field) => {
    jump.current = field ?? null;
    history.pushState(null, "", addressOf(slug, next));
  };
  const choose = (slug: string) => {
    saveDraft({ template: slug });
    // The same step, so the back button does not go through every template looked at
    history.replaceState(null, "", addressOf(slug, "template"));
  };

  // An address for a step that cannot be shown yet becomes the address of the one that is
  useEffect(() => {
    if (wantedTemplate && wanted !== step) history.replaceState(null, "", addressOf(wantedTemplate.slug, step));
  }, [wantedTemplate, wanted, step]);

  useEffect(() => {
    if (wantedTemplate) saveDraft({ template: wantedTemplate.slug });
  }, [wantedTemplate]);

  // A new step starts at its top, with the keyboard and screen readers on its heading
  const box = useRef<HTMLElement>(null);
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
    } else box.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [step]);

  const next: StageProps["next"] = {
    template: { label: "Continue with this template", short: "Continue", go: () => go("details", template.slug) },
    details: { label: "Continue to preview", short: "Continue", form },
    preview: { label: "Continue to review", short: "Continue", go: () => go("review") },
    review: null,
  }[step];
  const stage: StageProps = { template, step, draft, language, view, setView: (v) => setPicked({ step, view: v }), next, wrong: step === "details" && tried ? wrong : 0 };

  return (
    <>
      <Bar step={step} ready={ready} chosen={!!wantedTemplate} go={go} />
      <div className="studio-body" data-step={step}>
        <section key={step} ref={box} className="work">
          {step === "template" && <TemplateStep places={places} chosen={template.slug} occasion={occasion} setOccasion={setOccasion} missing={!!asked && !wantedTemplate} choose={choose} />}
          {step === "details" && <DetailsStep id={form} template={template} draft={draft} language={language} tried={tried} setTried={setTried} go={go} />}
          {step === "preview" && <PreviewStep template={template} draft={draft} language={language} go={go} />}
          {step === "review" && <ReviewStep template={template} draft={draft} language={language} go={go} />}
        </section>
        <aside className="stage" aria-label="Large preview">
          <Stage {...stage} />
        </aside>
      </div>
      <Dock {...stage} />
    </>
  );
}
