"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Reel } from "./Reel";
import { Stage, type StageProps } from "./Stage";

/** Phones and tablets: what is chosen and the button to go on, always within reach. The thumbnail opens the large preview. */
export function Dock(props: StageProps) {
  const { template, next, wrong } = props;
  const sheet = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => {
    setOpen(true);
    sheet.current?.showModal();
  };
  const close = () => sheet.current?.close();

  // Closed again whenever the page is left
  useLayoutEffect(() => {
    const el = sheet.current;
    return () => el?.close();
  }, []);

  return (
    <>
      <div className="dock">
        <button type="button" className="dock-look" aria-haspopup="dialog" aria-label={`${template.name}: open the large preview`} onClick={show}>
          <Reel key={template.slug} template={template} kind="thumb" />
          <span>
            <strong className="display">{template.name}</strong>
            <span>{wrong > 0 ? `${wrong} to check` : "Tap to preview"}</span>
          </span>
        </button>
        {next ? (
          <button type={next.form ? "submit" : "button"} form={next.form} className="btn" onClick={next.go}>
            {next.short}
          </button>
        ) : (
          <button type="button" className="btn btn-line" onClick={show}>
            See card
          </button>
        )}
      </div>
      <dialog
        ref={sheet}
        className="drawer peek"
        aria-label="Large preview"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A tap beside the sheet
          if (e.target === sheet.current) close();
        }}
      >
        <div className="peek-in">
          <button type="button" className="peek-close press" aria-label="Close the preview" onClick={close}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5L19 19M19 5L5 19" />
            </svg>
          </button>
          {open && (
            <Stage
              {...props}
              next={
                next && {
                  ...next,
                  go: () => {
                    close();
                    next.go?.();
                  },
                }
              }
            />
          )}
        </div>
      </dialog>
    </>
  );
}
