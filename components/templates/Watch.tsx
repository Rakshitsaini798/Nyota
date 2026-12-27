"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { addressOf } from "@/components/create/steps";
import { showDialog } from "@/components/showDialog";
import { languageNames } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, type Template } from "@/content/templates";
import { Reel } from "./Reel";

type Props = {
  /** The template being watched. It stays in place while the window fades out. */
  template: Template;
  open: boolean;
  onClose: () => void;
};

/** One template's video, large, over the dimmed page, with the button to use it beside it. */
export function Watch({ template: t, open, onClose }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = box.current!;
    if (open) showDialog(el);
    // Also when the page is left, for example with the back button
    return () => el.close();
  }, [open]);
  return (
    <dialog
      ref={box}
      className="watch"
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
          {priceOf(t) && <p>{priceOf(t)}</p>}
          {!t.video && <p className="watch-note">The video for this template is still to come.</p>}
          <Link href={addressOf(t.slug)} className="btn btn-big" onNavigate={onClose}>
            Use this template
          </Link>
          <Link href={`/templates/${t.slug}`} className="text-link" onNavigate={onClose}>
            See all its details
          </Link>
        </div>
      </div>
    </dialog>
  );
}
