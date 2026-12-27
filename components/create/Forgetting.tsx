"use client";

import { useEffect, useRef, useState } from "react";
import { bringIn } from "./chapters/bringIn";
import { clearDraft } from "./draft";
import { forgetAllPhotos } from "./photos/store";

/** "Remove all my details": asks once more in the same place, because it cannot be undone. */
export function Forgetting({ onRemoved }: { onRemoved: () => void }) {
  const [asking, setAsking] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const was = useRef(asking);
  // The focus goes with the question, and back again. All of the question is seen, also above the bar of a phone
  useEffect(() => {
    if (was.current !== asking) {
      box.current?.querySelector<HTMLElement>("p, button")?.focus({ preventScroll: true });
      if (asking) bringIn(box.current!);
    }
    was.current = asking;
  }, [asking]);
  return (
    <div ref={box} className="forgetting" onKeyDown={(e) => e.key === "Escape" && setAsking(false)}>
      {asking ? (
        <>
          <p tabIndex={-1}>This removes every name, date, place, note and photo you added, and cannot be undone.</p>
          <div>
            <button
              type="button"
              className="btn"
              onClick={() => {
                clearDraft();
                forgetAllPhotos();
                onRemoved();
              }}
            >
              Remove everything
            </button>
            <button type="button" className="btn btn-line" onClick={() => setAsking(false)}>
              Keep my details
            </button>
          </div>
        </>
      ) : (
        <button type="button" className="text-link" onClick={() => setAsking(true)}>
          Remove all my details
        </button>
      )}
    </div>
  );
}
