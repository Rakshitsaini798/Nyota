"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { showDialog } from "@/components/showDialog";
import type { Template } from "@/content/templates";
import { type Draft, type Placed, saveDraft } from "./draft";
import { Framed } from "./photos/Framed";
import { forgetPhotos } from "./photos/store";

/** After a change to a design with fewer frames: the customer says which photos stay. Nothing is removed before that. */
export function TooMany({ template, draft, onOther }: { template: Template; draft: Draft; onOther: () => void }) {
  const photos = draft.photos.filter((p): p is Placed => p !== null);
  const room = template.photos!.frames.length;
  const [kept, setKept] = useState<string[]>(() => photos.slice(0, room).map((p) => p.id));
  const box = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = box.current!;
    showDialog(el);
    return () => el.close();
  }, []);
  const left = photos.length - kept.length;
  return (
    <dialog
      ref={box}
      className="too-many"
      aria-labelledby="too-many"
      onCancel={(e) => {
        // It needs an answer, so Escape leads back to the templates and keeps every photo
        e.preventDefault();
        onOther();
      }}
    >
      <h2 id="too-many" className="display">
        Which {room === 1 ? "photo" : "photos"} would you like to <em>keep?</em>
      </h2>
      <p>
        {template.name} has room for {room === 1 ? "one photo" : `${room} photos`}, and you have added {photos.length}.
      </p>
      <ul role="list">
        {photos.map((p, i) => {
          const on = kept.includes(p.id);
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Photo ${i + 1}`}
                className="press"
                // With one place, another choice takes over. Otherwise one has to be let go first
                disabled={!on && kept.length >= room && room > 1}
                onClick={() => setKept(on ? kept.filter((id) => id !== p.id) : room === 1 ? [p.id] : [...kept, p.id])}
              >
                <Framed frame={{ form: "straight", ratio: "1:1" }} photo={p} />
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="too-many-count">
        {kept.length} of {room} chosen
      </p>
      <div>
        <button
          type="button"
          className="btn"
          disabled={!kept.length}
          onClick={() => {
            saveDraft({ photos: photos.filter((p) => kept.includes(p.id)) });
            forgetPhotos(photos.filter((p) => !kept.includes(p.id)).map((p) => p.id));
          }}
        >
          Keep {kept.length === 1 ? "this one" : `these ${kept.length}`}, remove {left === 1 ? "one" : left}
        </button>
        <button type="button" className="btn btn-line" onClick={onOther}>
          Choose another design
        </button>
      </div>
    </dialog>
  );
}
