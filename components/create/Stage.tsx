import { Reel } from "@/components/templates/Reel";
import type { Language } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Draft } from "./draft";
import { InvitationCard } from "./InvitationCard";
import { Phone } from "./Phone";
import type { Step } from "./steps";
import { Dots } from "./story/Dots";
import { isStory } from "./story/scenes";
import { Story } from "./story/Story";

export type View = "video" | "card";
/** What the one button of a step does. `quiet` while another button on the page comes first, and `short` is its name in the bar at the bottom. */
export type Next = { label: string; go: () => void; quiet?: boolean; short?: string } | null;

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
  /** The lines of the card that are being filled in, and the person they belong to. */
  lit: string[];
  /** Empty frames are shown on the card too. */
  posing: boolean;
  /** Which scene of the story is shown, when there are several events. */
  scene: string;
  setScene: (id: string) => void;
};

/** The large preview beside every step, on a phone, with the button to press next. */
export function Stage({ template, step, draft, language, view, setView, next, wrong, lit, posing, scene, setScene }: StageProps) {
  const card = view === "card";
  const story = isStory(template, draft);
  const sample = { template, language, draft, filling: step === "details", lit, posing };
  return (
    <div className="stage-in" data-story={story ? "" : undefined}>
      <div className="stage-switch" role="group" aria-label="Show in the preview">
        <button type="button" aria-pressed={card} onClick={() => setView("card")}>
          {story ? "Your story" : "Your card"}
        </button>
        <button type="button" aria-pressed={!card} onClick={() => setView("video")}>
          Template video
        </button>
      </div>
      <figure className="stage-screen">
        <Phone>
          <div className="stage-face" data-on={card ? undefined : ""} inert={card}>
            <Reel key={template.slug} template={template} kind="stage" play={!card} />
          </div>
          <div className="stage-face" data-on={card ? "" : undefined} inert={!card}>
            {story ? <Story {...sample} scene={scene} onScene={setScene} /> : <InvitationCard {...sample} />}
          </div>
        </Phone>
        {story && <Dots draft={draft} scene={scene} onScene={setScene} away={!card} />}
        {/* The other line is only for the eye: it keeps the place, so nothing moves */}
        <figcaption>{card ? "Sample layout, not your final video" : template.video ? "The template, with its own sample names" : "The video for this template is still to come"}</figcaption>
      </figure>
      <div className="stage-foot">
        {next ? (
          <>
            <button type="button" className={`btn btn-big ${next.quiet ? "btn-line" : ""}`} onClick={next.go}>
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
            <p>Nothing has been ordered, paid or sent. Your details stay on this device.</p>
          </div>
        )}
      </div>
    </div>
  );
}
