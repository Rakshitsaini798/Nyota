"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useOccasionFilter } from "@/components/OccasionFilter";
import { VideoSlot } from "@/components/VideoSlot";
import { occasions, templates, type Video } from "@/content/videos";

const filters = ["All", ...occasions] as const;
const shape = (v: Video) => (v.ratio === "9:16" ? 9 / 16 : 16 / 9);

export function Templates() {
  const [filter, setFilter] = useOccasionFilter();
  const [preview, setPreview] = useState<Video>(templates[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = templates.filter((t) => filter === "All" || t.occasion === filter);

  const open = (t: Video) => {
    setPreview(t);
    dialog.current?.showModal();
  };

  return (
    <section id="templates" className="bg-ivory py-20 sm:py-28">
      <div className="wrap">
        <h2 className="display text-[length:var(--text-h2)] leading-[1.1]">Featured templates</h2>
        <div role="group" aria-label="Show templates for" className="mt-6 flex flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              className="filter press"
              onClick={() => setFilter(f)}
            >
              <span>{f}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {`${shown.length} ${shown.length === 1 ? "template" : "templates"} shown`}
        </p>

        {shown.length > 0 ? (
          <ul key={filter} className="gallery mt-8" data-solo={shown.length === 1 || undefined} data-filtered={filter !== "All" || undefined}>
            {shown.map((t) => (
              <li key={t.id} data-ratio={t.ratio} style={{ "--shape": shape(t) } as CSSProperties}>
                <VideoSlot video={t} label="Template video" />
                <div className="gallery-caption">
                  <div>
                    <h3 className="display text-[20px] leading-tight">{t.title}</h3>
                    <p className="mt-1 text-[14px] leading-snug">
                      {t.occasion}
                      {t.placeholder && <span className="block">Placeholder name</span>}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    aria-label={`Preview ${t.title}`}
                    onClick={() => open(t)}
                  >
                    Preview
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8">There are no templates for this occasion yet. Choose another, or see them all.</p>
        )}
      </div>

      <dialog
        ref={dialog}
        className="preview"
        aria-labelledby="preview-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="p-4 sm:p-5" style={{ "--shape": shape(preview) } as CSSProperties}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 id="preview-title" className="display text-[22px] leading-tight">
                {preview.title}
              </h2>
              <p className="text-[14px]">{preview.occasion}</p>
            </div>
            <button type="button" className="btn btn-secondary" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <div className="preview-slot">
            <VideoSlot key={preview.id} video={preview} label="Template video" />
          </div>
        </div>
      </dialog>
    </section>
  );
}
