import type { Language } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Draft } from "./draft";
import { InvitationCard } from "./InvitationCard";
import { Reel } from "./Reel";
import type { Step } from "./steps";

export type View = "video" | "card";
/** What the one button of a step does. The form of "Details" is sent by its id. */
export type Next = { label: string; form?: string; go?: () => void } | null;

export type StageProps = {
  template: Template;
  step: Step;
  draft: Draft;
  language: Language;
  /** The template's video, or the sample card with the customer's words. */
  view: View;
  setView: (view: View) => void;
  next: Next;
  /** How many details still need another look, once the customer has tried to go on. */
  wrong: number;
};

/** The large preview beside the last three steps, with the button to press next. It is only as big as what is in it. */
export function Stage({ template, step, draft, language, view, setView, next, wrong }: StageProps) {
  const card = view === "card";
  return (
    <div className="stage-in" data-shape={template.shape}>
      <div className="stage-switch" role="group" aria-label="Show in the preview">
        <button type="button" aria-pressed={card} onClick={() => setView("card")}>
          Your card
        </button>
        <button type="button" aria-pressed={!card} onClick={() => setView("video")}>
          Template video
        </button>
      </div>
      <div className="stage-screen">
        <div className="stage-face" data-on={card ? undefined : ""} inert={card}>
          <Reel key={template.slug} template={template} kind="stage" play={!card} />
        </div>
        <figure className="stage-face" data-on={card ? "" : undefined} inert={!card}>
          <InvitationCard template={template} language={language} details={draft.details} filling={step === "details"} />
          <figcaption>Sample layout, not your final video</figcaption>
        </figure>
      </div>
      <div className="stage-foot">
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
            <h2 className="display">Ordering is not connected yet</h2>
            <p>Nothing has been ordered, paid or sent. Your details stay in this tab.</p>
          </div>
        )}
      </div>
    </div>
  );
}
