"use client";

import { useLayoutEffect, useRef } from "react";
import { languageNames } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { shapeOf, type Template } from "@/content/templates";
import { Reel } from "./Reel";

type Props = {
  /** The template being watched. It stays in place while the window fades out. */
  template: Template;
  open: boolean;
  chosen: boolean;
  onChoose: () => void;
  onContinue: () => void;
  onClose: () => void;
};

/** One template's video, large, over the dimmed page, with the button to choose it beside it. */
export function Watch({ template: t, open, chosen, onChoose, onContinue, onClose }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = box.current!;
    if (open && !el.open) {
      el.showModal();
      // The browser would start on the first button, which is the video's own
      el.querySelector<HTMLElement>(".btn")!.focus({ preventScroll: true });
    }
    // Also when the page is left, for example with the back button
    return () => el.close();
  }, [open]);
  return (
    <dialog
      ref={box}
      className="watch"
      data-shape={t.shape}
      aria-labelledby="watch-name"
      // Closed by the Escape key, or by the browser
      onClose={() => box.current?.open || onClose()}
      onClick={(e) => {
        // A click beside it
        if (e.target === box.current) onClose();
      }}
    >
      <div className="watch-in">
        <Reel key={t.slug} template={t} kind="stage" play={open} />
        <div className="watch-words">
          <button type="button" className="watch-close press" aria-label="Close" onClick={onClose}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5L19 19M19 5L5 19" />
            </svg>
          </button>
          <h2 id="watch-name" className="display">
            {t.name}
          </h2>
          <p>
            {occasionOf(t.occasion).name}. {languageNames(t.languages)}.
          </p>
          <p>{shapeOf(t).use}</p>
          {!t.video && <p className="watch-note">The video for this template is still to come.</p>}
          <button type="button" className="btn btn-big" onClick={chosen ? onContinue : onChoose}>
            {chosen ? "Continue with this template" : "Choose this template"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
