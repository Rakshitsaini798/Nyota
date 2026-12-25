import { languageNames, type Language } from "@/content/languages";
import { shapeOf, type Template } from "@/content/templates";
import type { Draft } from "./draft";
import { InvitationCard } from "./InvitationCard";
import { Reel } from "./Reel";
import type { Step } from "./steps";

export type View = "video" | "card";

export type StageProps = {
  template: Template;
  step: Step;
  draft: Draft;
  language: Language;
  /** The template's video, or the sample card with the customer's words. */
  view: View;
  setView: (view: View) => void;
  /** What the one button of this step does. The form of "Details" is sent by its id. */
  next: { label: string; short: string; form?: string; go?: () => void } | null;
  /** How many details still need another look, once the customer has tried to go on. */
  wrong: number;
};

/** The large preview. It stays beside every step, and always holds the button to press next. */
export function Stage({ template, step, draft, language, view, setView, next, wrong }: StageProps) {
  const card = view === "card";
  return (
    <div className="stage-in" data-shape={template.shape} data-view={view}>
      {step !== "template" && (
        <div className="stage-switch" role="group" aria-label="Show in the preview">
          <button type="button" aria-pressed={card} onClick={() => setView("card")}>
            Your card
          </button>
          <button type="button" aria-pressed={!card} onClick={() => setView("video")}>
            Template video
          </button>
        </div>
      )}
      <div className="stage-screen">
        <div className="stage-fit">
          <div className="stage-face" data-on={card ? undefined : ""} inert={card}>
            <Reel key={template.slug} template={template} kind="stage" play={!card} />
          </div>
          {step !== "template" && (
            <figure className="stage-face" data-on={card ? "" : undefined} inert={!card}>
              <InvitationCard template={template} language={language} details={draft.details} filling={step === "details"} />
              <figcaption className="tag">Sample layout, not your final video</figcaption>
            </figure>
          )}
        </div>
      </div>
      <div className="stage-foot">
        <div className="stage-name">
          <h2 className="display">{template.name}</h2>
          <p>
            <span>{languageNames(template.languages)}</span>{" "}
            <span>
              {shapeOf(template).name} video, {template.shape}
            </span>
          </p>
        </div>
        {next ? (
          <>
            <button type={next.form ? "submit" : "button"} form={next.form} className="btn btn-big" onClick={next.go}>
              {next.label}
            </button>
            {wrong > 0 && (
              <p role="status" className="problem">
                {wrong === 1 ? "One detail needs" : `${wrong} details need`} another look.
              </p>
            )}
          </>
        ) : (
          <div className="stop">
            <h3 className="display">Ordering is not connected yet</h3>
            <p>No order has been placed, and there is nothing to pay. Your details have not been sent to anyone.</p>
          </div>
        )}
      </div>
    </div>
  );
}
