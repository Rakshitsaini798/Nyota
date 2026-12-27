"use client";

import Link from "next/link";
import { useLayoutEffect } from "react";
import { addressOf } from "@/components/create/steps";
import { useOver } from "@/components/useOver";
import { languageNames } from "@/content/languages";
import { isSeveral, madeFor, priceOf, roomOf, type Template } from "@/content/templates";
import { Reel } from "./Reel";

type Props = {
  /** The template being watched. It stays in place while the window fades out. */
  template: Template;
  open: boolean;
  onClose: () => void;
};

/** One template's video, large, over the dimmed page, with the button to use it beside it. */
export function Watch({ template: t, open, onClose }: Props) {
  const { dialog: box, open: show, leave } = useOver();
  useLayoutEffect(() => {
    const el = box.current!;
    if (open) show();
    // Also when the page is left
    return () => el.close();
  }, [box, open, show]);
  /** A link in it leads on: the new page takes the place of this window in the browser's history. */
  const follow = () => {
    leave();
    onClose();
  };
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
            {isSeveral(t) ? roomOf(t) : madeFor(t)}. {languageNames(t.languages)}.
          </p>
          {priceOf(t) && <p>{priceOf(t)}</p>}
          {!t.video && <p className="watch-note">The video for this template is still to come.</p>}
          <Link href={addressOf(t.slug)} className="btn btn-big" replace onNavigate={follow}>
            Use this template
          </Link>
          <Link href={`/templates/${t.slug}`} className="text-link" replace onNavigate={follow}>
            See all its details
          </Link>
        </div>
      </div>
    </dialog>
  );
}
