"use client";

import { useRef, useState } from "react";
import { showDialog } from "@/components/showDialog";
import { Reel } from "@/components/templates/Reel";
import { inOrder } from "@/content/events";
import { and, writeEvent, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { type Draft, fieldsOf } from "./draft";
import { InvitationCard } from "./InvitationCard";
import { Phone } from "./Phone";
import type { Step } from "./steps";
import { Dots } from "./story/Dots";
import { isStory } from "./story/scenes";
import { Story } from "./story/Story";

export type View = "video" | "card";
/** What the one button of a step does. `quiet` while another button on the page comes first. */
export type Next = { label: string; go: () => void; quiet?: boolean } | null;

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
  const [large, setLarge] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const modal = useRef<HTMLDialogElement>(null);

  const openLarge = () => {
    setLarge(true);
    showDialog(modal.current);
  };

  const closeLarge = () => {
    modal.current?.close();
    setLarge(false);
  };

  const { code } = languageOf(language);
  const w = writeInvitation(fieldsOf(template, draft), draft.details, code, draft.turned);
  const events = inOrder(draft.events).map((ev) => writeEvent(ev, code));
  const namesLine = w.names.map((n) => n.text).filter(Boolean).join(` ${and[code]} `);
  const byLines = w.by ? w.by.lines.map((l) => l.text).filter(Boolean) : [];
  const hasDetails = Boolean(namesLine || byLines.length || events.some((ev) => ev.date || ev.venue || ev.city) || w.note.trim());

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
            <Reel key={template.slug} template={template} kind="stage" play={!card && !large} />
          </div>
          <div className="stage-face" data-on={card ? "" : undefined} inert={!card}>
            {story ? <Story {...sample} scene={scene} onScene={setScene} /> : <InvitationCard {...sample} />}
          </div>
        </Phone>
        {story && <Dots draft={draft} scene={scene} onScene={setScene} away={!card} />}
        {/* The other line is only for the eye: it keeps the place, so nothing moves */}
        <figcaption>{card ? "Sample layout, not your final video" : template.video ? "The template, with its own sample names" : "The video for this template is still to come"}</figcaption>
        <button type="button" className="text-link stage-expand" onClick={openLarge}>
          Preview large
        </button>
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

      <dialog
        ref={modal}
        className="stage-modal"
        aria-label={`${template.name} large preview`}
        onClose={() => setLarge(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLarge();
        }}
      >
        <div className="stage-modal-in">
          <div className="stage-modal-bar">
            <div className="stage-switch" role="group" aria-label="Show in the large preview">
              <button type="button" aria-pressed={card} onClick={() => setView("card")}>
                {story ? "Your story" : "Your card"}
              </button>
              <button type="button" aria-pressed={!card} onClick={() => setView("video")}>
                Template video
              </button>
            </div>
            {!card && template.video && hasDetails && (
              <button type="button" className="stage-modal-toggle" aria-pressed={overlay} onClick={() => setOverlay((v) => !v)}>
                {overlay ? "Hide your details" : "Show your details"}
              </button>
            )}
            <button type="button" className="stage-modal-close" aria-label="Close large preview" onClick={closeLarge}>
              ×
            </button>
          </div>
          <div className="stage-modal-frame">
            <Phone>
              <div className="stage-face" data-on={card ? undefined : ""} inert={card}>
                <Reel key={`${template.slug}-large`} template={template} kind="stage" play={large && !card} />
                {!card && overlay && hasDetails && (
                  <div className="stage-overlay" lang={code}>
                    {namesLine && <p className="stage-overlay-names display">{namesLine}</p>}
                    {byLines.length > 0 && <p className="stage-overlay-by">{byLines.join(" · ")}</p>}
                    {events.map((ev, i) => {
                      const when = [ev.date, ev.time].filter(Boolean).join(", ");
                      const where = [ev.venue, ev.city].filter(Boolean).join(", ");
                      if (!when && !where) return null;
                      return (
                        <p key={i} className="stage-overlay-event">
                          {events.length > 1 ? <strong>{ev.name}: </strong> : null}
                          {[when, where].filter(Boolean).join(" · ")}
                        </p>
                      );
                    })}
                    {w.note.trim() && <p className="stage-overlay-note">{w.note}</p>}
                  </div>
                )}
              </div>
              <div className="stage-face" data-on={card ? "" : undefined} inert={!card}>
                {story ? <Story {...sample} scene={scene} onScene={setScene} /> : <InvitationCard {...sample} />}
              </div>
            </Phone>
            {story && <Dots draft={draft} scene={scene} onScene={setScene} away={!card} />}
          </div>
        </div>
      </dialog>
    </div>
  );
}
