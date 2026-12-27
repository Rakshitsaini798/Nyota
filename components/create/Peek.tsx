"use client";

import { useLayoutEffect } from "react";
import { useOver } from "@/components/useOver";
import { Stage, type StageProps } from "./Stage";

/** Phones and tablets: the large preview in a sheet from the bottom of the screen. */
export function Peek({ open, onClose, ...stage }: StageProps & { open: boolean; onClose: () => void }) {
  const { dialog: sheet, open: show, leave } = useOver();
  useLayoutEffect(() => {
    const el = sheet.current!;
    if (open) show();
    // Closed again whenever the page is left
    return () => el.close();
  }, [sheet, open, show]);
  const { next } = stage;
  return (
    <dialog
      ref={sheet}
      className="drawer peek"
      aria-label="Large preview"
      onClose={() => sheet.current?.open || onClose()}
      onClick={(e) => {
        // A tap beside the sheet
        if (e.target === sheet.current) onClose();
      }}
    >
      <button type="button" className="peek-close press" aria-label="Close the preview" onClick={onClose}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5L19 19M19 5L5 19" />
        </svg>
      </button>
      {open && (
        <Stage
          {...stage}
          next={
            next && {
              ...next,
              go: () => {
                // The next step takes the place of the sheet in the browser's history (moveTo in useOver.ts)
                leave();
                onClose();
                next.go();
              },
            }
          }
        />
      )}
    </dialog>
  );
}
