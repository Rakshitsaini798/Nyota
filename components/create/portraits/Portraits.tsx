"use client";

import { useEffect, useRef, useState } from "react";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import { bringIn } from "../chapters/bringIn";
import type { Asked } from "../chapters/Entry";
import { aloneIn, type Draft, mayBeAlone, photosIn, saveDraft, seatsOf, wayOf } from "../draft";
import { formOf, looksSoft } from "../photos/frames";
import { PHOTO_TYPES } from "../photos/read";
import { usePhotos } from "../photos/usePhotos";
import { PHONE, useMedia } from "../useMedia";
import { Couple, Inviter } from "./Couple";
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

/** Names and photos as one scene. */
export function Portraits({ template, draft, on, lost, skip, ...asked }: Props) {
  const way = wayOf(template, draft);
  const alone = aloneIn(template, draft);
  const photos = photosIn(template, draft);
  const work = usePhotos(template);
  // On a phone the names come first, unless the question is whose portrait it is
  const below = useMedia(PHONE) && !alone;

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

  // Why a photo was not taken has to be seen, wherever the page stands
  const saying = useRef<HTMLDivElement>(null);
  const refused = work.said.join();
  useEffect(() => {
    if (refused) bringIn(saying.current!);
  }, [refused]);

  const soft = way ? photos.filter(({ photo }) => looksSoft(formOf(way), photo)) : [];
  const single = way === "each" && !alone && photos.length === 1 && adjusting === null;
  return (
    <div className="portraits" data-over={over ? "" : undefined}>
      <input ref={files} type="file" accept={PHOTO_TYPES} multiple hidden onChange={chosen} />
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={chosen} />
      {!below && <Inviter template={template} draft={draft} />}
      <Couple {...shared} />
      <div ref={saying} role="status" className="portraits-said">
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
      {below && <Inviter template={template} draft={draft} />}

      {(way || mayBeAlone(template, draft)) && (
        <div className="portraits-ways">
          {template.photos.length > 1 && !alone && (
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
          {mayBeAlone(template, draft) && !alone && (
            <button
              type="button"
              className="text-link"
              onClick={() => {
                adjust(null);
                // The one who has a name or a photo already
                saveDraft({ alone: !draft.details.first?.trim() && draft.details.second?.trim() ? "second" : "first" });
              }}
            >
              Only for one of you
            </button>
          )}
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
