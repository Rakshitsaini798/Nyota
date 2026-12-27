"use client";

import { useEffect, useRef } from "react";
import type { Event } from "@/content/events";
import { bringIn } from "../chapters/bringIn";
import { callEvent } from "../draft";

/** Asked before an event with details is taken out, in the place where that was wanted. */
export function Question({ event, onYes, onNo }: { event: Event; onYes: () => void; onNo: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current!.querySelector<HTMLElement>("p")!.focus({ preventScroll: true });
    bringIn(box.current!);
  }, []);
  const parts = [(event.date || event.time) && "day", (event.venue.trim() || event.city.trim()) && "venue"].filter(Boolean);
  return (
    <div ref={box} className="really" role="group" aria-label={`Remove ${callEvent(event)}?`} onKeyDown={(e) => e.key === "Escape" && onNo()}>
      <p tabIndex={-1}>
        Remove {callEvent(event)}
        {parts.length > 0 && `, with its ${parts.join(" and ")}`}?
      </p>
      <div>
        <button type="button" className="btn" onClick={onYes}>
          Remove
        </button>
        <button type="button" className="btn btn-line" onClick={onNo}>
          Keep it
        </button>
      </div>
    </div>
  );
}
