"use client";

import { useEffect, useRef, useState } from "react";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import type { Asked } from "../chapters/Entry";
import { type Draft, photosIn, problemWith, saveDraft, seatsOf, wayOf } from "../draft";
import { formOf, looksSoft } from "../photos/frames";
import { PHOTO_TYPES } from "../photos/read";
import { usePhotos } from "../photos/usePhotos";
import { Couple, Inviter, Swap } from "./Couple";
import { Lone } from "./Lone";
import type { FrameWork } from "./Portrait";

type Props = Asked & {
  template: Template;
  draft: Draft;
  /** The chapter is open. */
  on: boolean;
  /** Earlier photos are gone after 24 hours. */
  lost: boolean;
  /** Goes on to the next chapter. */
  skip: () => void;
};

/** Names and photos as one scene, laid out for the occasion. */
export function Portraits({ template, draft, on, lost, skip, ...asked }: Props) {
  const way = wayOf(template, draft);
  const two = template.fields.some((f) => f.id === "second");
  const photos = photosIn(template, draft);
  const work = usePhotos(template);

  const [adjusting, adjust] = useState<Seat | null>(null);
  // The chapter always opens with the scene as it is
  const [was, setWas] = useState(on);
  if (was !== on) {
    setWas(on);
    adjust(null);
  }

  /** One new photo can be put in its place at once. After several, each has its own "Edit". */
  const add = async (files: File[], to?: Seat) => {
    const filled = await work.add(files, to);
    if (filled.length === 1 && files.length === 1) adjust(filled[0]);
  };

  // One hidden file field for all of the frames, and one for the camera
  const files = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const target = useRef<Seat>(undefined);
  const chosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = [...(e.target.files ?? [])];
    // So that the same photo can be chosen again
    e.target.value = "";
    const to = target.current;
    target.current = undefined;
    add(list, to);
  };

  // While this chapter is open, photos can be dropped anywhere on the page. Beside a frame they go to the free ones
  const [over, setOver] = useState<Seat | "any" | null>(null);
  const adding = useRef(add);
  useEffect(() => {
    adding.current = add;
  });
  useEffect(() => {
    if (!on || !way) return;
    const seatAt = (e: DragEvent) => (e.target instanceof Element ? (e.target.closest<HTMLElement>(".niche")?.dataset.seat as Seat | undefined) : undefined);
    const carried = (e: DragEvent) => !!e.dataTransfer?.types.includes("Files");
    const hold = (e: DragEvent) => {
      if (!carried(e)) return;
      e.preventDefault();
      e.dataTransfer!.dropEffect = "copy";
      setOver(seatAt(e) ?? "any");
    };
    const leave = (e: DragEvent) => e.relatedTarget === null && setOver(null);
    const dropped = (e: DragEvent) => {
      if (!carried(e)) return;
      e.preventDefault();
      setOver(null);
      adjust(null);
      adding.current([...e.dataTransfer!.files], seatAt(e));
    };
    addEventListener("dragover", hold);
    addEventListener("dragleave", leave);
    addEventListener("drop", dropped);
    return () => {
      removeEventListener("dragover", hold);
      removeEventListener("dragleave", leave);
      removeEventListener("drop", dropped);
    };
  }, [on, way]);

  const frames: FrameWork = {
    opening: work.opening,
    over,
    adjusting,
    adjust,
    pick: (seat, withCamera) => {
      target.current = seat;
      (withCamera ? camera : files).current?.click();
    },
    change: work.change,
    remove: work.remove,
  };
  const shared = { template, draft, work: frames, ...asked };

  const stamp = template.fields.find((f) => f.id === "years" || f.id === "age");
  const wrong = stamp && (asked.tried || asked.details[stamp.id]?.trim()) ? problemWith(stamp, asked.details[stamp.id]) : "";
  const soft = way ? photos.filter(({ photo }) => looksSoft(formOf(template.occasion, way), photo)) : [];
  const single = way === "each" && photos.length === 1 && adjusting === null;
  return (
    <div className="portraits" data-over={over ? "" : undefined}>
      <input ref={files} type="file" accept={PHOTO_TYPES} multiple hidden onChange={chosen} />
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={chosen} />
      {two && template.occasion !== "anniversaries" && <Inviter template={template} draft={draft} />}
      {two ? <Couple {...shared} /> : <Lone {...shared} />}

      <div role="status" className="portraits-said">
        {wrong && (
          <p id="stamp-problem" className="problem">
            {wrong}
          </p>
        )}
        {lost && !photos.length && way && <p>The photos you added earlier are gone. They are kept on this device for up to 24 hours, so please add them again.</p>}
        {work.said.map((text) => (
          <p key={text} className="problem">
            {text}
          </p>
        ))}
        {adjusting === null && soft.length > 0 && (
          <p>
            {soft.length === 1 ? "This photo is small and may look blurry in the video." : "Both photos are small and may look blurry in the video."} You can still use{" "}
            {soft.length === 1 ? "it" : "them"}.
          </p>
        )}
        {single && !work.opening.length && <p>With one portrait, the invitation shows only that one. Add the other, or use one photo of you both.</p>}
      </div>

      {(way || two) && (
        <div className="portraits-ways">
          {template.photos.length > 1 && (
            <button
              type="button"
              className="text-link"
              onClick={() => {
                adjust(null);
                saveDraft({ way: way === "each" ? "one" : "each" });
              }}
            >
              {way === "each" ? "Use one photo together" : "Use two portraits"}
            </button>
          )}
          {two && template.occasion === "anniversaries" && <Swap turned={draft.turned} />}
          {way && !photos.length && (
            <button type="button" className="text-link portraits-skip" onClick={skip}>
              Continue without photos
            </button>
          )}
        </div>
      )}
      {way && photos.length < seatsOf(template, draft).length && (
        <p className="portraits-tip">Clear faces work best. Use photos you have permission to share: JPG, PNG, WebP or iPhone HEIC, up to 15 MB.</p>
      )}
    </div>
  );
}
