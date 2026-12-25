"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FieldId } from "@/content/fields";
import { languageNames, languageOf } from "@/content/languages";
import { templateOf } from "@/content/templates";
import { DetailsStep } from "./DetailsStep";
import { Dock } from "./Dock";
import { languageFor, problemsIn, saveDraft, useDraftRead } from "./draft";
import { Peek } from "./Peek";
import { PreviewStep } from "./PreviewStep";
import { ReviewStep } from "./ReviewStep";
import { type Next, Stage, type StageProps, type View } from "./Stage";
import { addressOf, type Go, type Step } from "./steps";
import { TemplateStep } from "./TemplateStep";
import { Wait } from "./Wait";
import { Watch } from "./Watch";
import { useWhere } from "./where";

export const Create = () => (useDraftRead() ? <Studio /> : <Wait />);

/** The four steps. The bar above them, which shows which one is open, is the header of the website. */
function Studio() {
  const { draft, template, step, missing, early } = useWhere();
  const slug = template?.slug;

  /** A field to go straight to, after "Edit". */
  const jump = useRef<FieldId | "language" | null>(null);
  const go: Go = (next, to = slug, field) => {
    jump.current = field ?? null;
    history.pushState(null, "", addressOf(to, next));
  };
  const choose = (to: string) => {
    saveDraft({ template: to });
    // The same step, so the back button does not go through every template looked at
    history.replaceState(null, "", addressOf(to, "template"));
  };

  // An address for a step that cannot be shown yet becomes the address of the one that is
  useEffect(() => {
    if (early) history.replaceState(null, "", addressOf(slug, step));
  }, [early, slug, step]);
  useEffect(() => {
    if (slug) saveDraft({ template: slug });
  }, [slug]);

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

  /** The template whose video is open, large, on the first step. */
  const [watching, setWatching] = useState<{ slug: string; open: boolean } | null>(null);
  const watched = templateOf(watching?.slug);
  const shut = () => setWatching((w) => w && { ...w, open: false });

  if (step === "template" || !template) {
    return (
      <>
        <div className="studio-body" data-step="template">
          <section key="template" ref={box} className="work">
            <TemplateStep chosen={slug} missing={missing} choose={choose} watch={(to) => setWatching({ slug: to, open: true })} />
          </section>
        </div>
        <Dock
          template={template}
          note={template ? languageNames(template.languages) : ""}
          look={{ name: "Watch it again", open: () => slug && setWatching({ slug, open: true }) }}
          next={{ label: "Continue", go: () => go("details") }}
        />
        {watching && watched && (
          <Watch
            template={watched}
            open={watching.open}
            chosen={watched === template}
            onChoose={() => {
              choose(watched.slug);
              shut();
            }}
            onContinue={() => go("details", watched.slug)}
            onClose={shut}
          />
        )}
      </>
    );
  }
  return <Filling {...{ box, template, step, draft, go }} />;
}

/** "Details", "Preview" and "Review": the step itself, and the large preview beside it. */
function Filling({ box, template, step, draft, go }: Pick<StageProps, "template" | "step" | "draft"> & { box: React.Ref<HTMLElement>; go: Go }) {
  const form = useId();
  const language = languageFor(template, draft);

  /** The customer has pressed the button under the form, so every empty field may now be pointed out. */
  const [tried, setTried] = useState(false);
  const wrong = step === "details" && tried ? problemsIn(template, draft.details).length : 0;

  // The video first. The card takes over with the first word, unless the customer has picked one of the two for this step
  const [picked, setPicked] = useState<{ step: Step; view: View } | null>(null);
  const typed = template.fields.some((f) => draft.details[f.id]?.trim());
  const view: View = picked?.step === step ? picked.view : step !== "details" || typed ? "card" : "video";

  const [peek, setPeek] = useState(false);
  const next: Next = step === "details" ? { label: "Continue to preview", form } : step === "preview" ? { label: "Continue to review", go: () => go("review") } : null;
  const stage: StageProps = { template, step, draft, language, view, setView: (v) => setPicked({ step, view: v }), next, wrong };

  return (
    <>
      <div className="studio-body" data-step={step}>
        <section key={step} ref={box} className="work">
          {step === "details" && <DetailsStep id={form} template={template} draft={draft} language={language} tried={tried} setTried={setTried} go={go} />}
          {step === "preview" && <PreviewStep template={template} draft={draft} language={language} go={go} />}
          {step === "review" && <ReviewStep template={template} draft={draft} language={language} go={go} />}
        </section>
        <aside className="stage" aria-label="Large preview" data-shape={template.shape}>
          <Stage {...stage} />
        </aside>
      </div>
      <Dock
        template={template}
        note={wrong > 0 ? `${wrong} to check` : step === "details" ? "Tap to preview" : `In ${languageOf(language).name}`}
        look={{ name: "Open the large preview", open: () => setPeek(true) }}
        next={next}
      />
      <Peek {...stage} open={peek} onClose={() => setPeek(false)} />
    </>
  );
}
