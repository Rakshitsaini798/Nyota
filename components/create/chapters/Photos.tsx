"use client";

import { useEffect, useRef, useState } from "react";
import type { PhotoSetting } from "@/content/photos";
import type { Template } from "@/content/templates";
import { countPhotos, type Draft, photoProblem, photosIn } from "../draft";
import { arrangeAlbum } from "../photos/album";
import { Framed, looksSoft } from "../photos/Framed";
import { placeStyle } from "../photos/Pages";
import { PHOTO_TYPES } from "../photos/read";
import { usePhotos } from "../photos/usePhotos";
import { PHONE, TOUCH, useMedia } from "../useMedia";
import { Adjust } from "./Adjust";
import { bringIn } from "./bringIn";

type Props = {
  template: Template;
  draft: Draft;
  /** The chapter is open. */
  on: boolean;
  tried: boolean;
  /** Earlier photos are gone after 24 hours. */
  lost: boolean;
  /** Goes on to the next chapter. */
  skip: () => void;
};

/** The customer's photos, in the frames of the template, like a page of an album. */
export function Photos({ template, draft, on, tried, lost, skip }: Props) {
  const { frames, min } = template.photos as PhotoSetting;
  const phone = useMedia(PHONE);
  const touch = useMedia(TOUCH);
  const photos = photosIn(template, draft);
  const work = usePhotos(template);
  const { ratio, places } = arrangeAlbum(frames, phone ? 0.86 : 2);

  /** The photo that is being adjusted, large. */
  const [picked, setPicked] = useState<number | null>(null);
  // The chapter always opens with the album
  const [was, setWas] = useState(on);
  if (was !== on) {
    setWas(on);
    if (on) setPicked(null);
  }
  const adjusting = picked !== null && photos[picked] ? picked : null;
  const box = useRef<HTMLDivElement>(null);
  const back = (i: number) => {
    setPicked(null);
    requestAnimationFrame(() => {
      const photo = box.current?.querySelector<HTMLElement>(`[data-spot="${i}"] button`);
      if (!photo) return;
      photo.focus({ preventScroll: true });
      bringIn(photo);
    });
  };

  // One hidden file field for the frames, and one for the camera
  const files = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const target = useRef<number | undefined>(undefined);
  const ask = (field: React.RefObject<HTMLInputElement | null>, i?: number) => {
    target.current = i;
    field.current?.click();
  };
  const chosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = [...(e.target.files ?? [])];
    // So that the same photo can be chosen again
    e.target.value = "";
    work.add(list, target.current);
  };

  // While this chapter is open, photos can be dropped anywhere on the page. Beside a frame they go to the free ones
  const [drop, setDrop] = useState<number | "any" | null>(null);
  const { add } = work;
  const adding = useRef(add);
  useEffect(() => {
    adding.current = add;
  });
  useEffect(() => {
    if (!on) return;
    const spotAt = (e: DragEvent) => {
      const spot = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-spot]") : null;
      return spot ? Number(spot.dataset.spot) : undefined;
    };
    const over = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes("Files")) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
      setDrop(spotAt(e) ?? "any");
    };
    const leave = (e: DragEvent) => e.relatedTarget === null && setDrop(null);
    const dropped = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes("Files")) return;
      e.preventDefault();
      setDrop(null);
      setPicked(null);
      adding.current([...e.dataTransfer.files], spotAt(e));
    };
    addEventListener("dragover", over);
    addEventListener("dragleave", leave);
    addEventListener("drop", dropped);
    return () => {
      removeEventListener("dragover", over);
      removeEventListener("dragleave", leave);
      removeEventListener("drop", dropped);
    };
  }, [on]);

  const album = useRef<HTMLDivElement>(null);
  const lift = useLift(album, adjusting === null, (a, b) => work.swap(a, b));
  const count = countPhotos(photos);
  const missing = tried ? photoProblem(template, draft) : "";
  const soft = photos.flatMap((p, i) => (p && looksSoft(frames[i], p) ? [i + 1] : []));

  return (
    <div ref={box} data-field="photos" className="photos" data-drop={drop === null ? undefined : ""}>
      <input ref={files} type="file" accept={PHOTO_TYPES} multiple hidden onChange={chosen} />
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={chosen} />

      {adjusting !== null ? (
        <Adjust
          key={photos[adjusting]!.id}
          frames={frames}
          photos={photos}
          at={adjusting}
          change={(p) => work.change(adjusting, p)}
          move={(to) => {
            work.swap(adjusting, to);
            setPicked(to);
          }}
          replace={() => ask(files, adjusting)}
          remove={() => {
            work.remove(adjusting);
            back(adjusting);
          }}
          done={() => back(adjusting)}
        />
      ) : (
        <>
          <div ref={album} className="album" style={{ aspectRatio: ratio, "--ratio": ratio } as React.CSSProperties}>
            {frames.map((frame, i) => {
              const photo = photos[i];
              const opening = work.opening.includes(i);
              return (
                <div key={i} className="spot" data-spot={i} data-over={drop === i || (drop === "any" && !photo) ? "" : undefined} style={placeStyle(places[i])}>
                  {/* What stays behind while a photo is lifted out */}
                  {photo && <Framed frame={frame} photo={null} />}
                  <button
                    type="button"
                    className={photo ? "spot-photo" : "spot-add"}
                    aria-label={photo ? `Photo ${i + 1}. Adjust` : `Add photo ${i + 1}`}
                    aria-busy={opening}
                    onClick={() => (photo ? lift.quiet() || setPicked(i) : ask(files, i))}
                    {...(photo ? lift.on(i) : {})}
                  >
                    <Framed frame={frame} photo={photo} />
                    {opening ? (
                      <span className="spot-word">Opening…</span>
                    ) : photo ? (
                      <span className="spot-pill">Adjust</span>
                    ) : (
                      <span className="spot-plus">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                          <path d="M9 2V16M2 9H16" />
                        </svg>
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="photo-foot">
            {count < frames.length && (
              <div className="photo-ways">
                <button type="button" className="btn btn-line" onClick={() => ask(files)}>
                  {count ? "Add more photos" : "Choose photos"}
                </button>
                {touch && (
                  <button type="button" className="btn btn-line" onClick={() => ask(camera)}>
                    Take a photo
                  </button>
                )}
                {phone && !count && !min && (
                  <button type="button" className="text-link" onClick={skip}>
                    Continue without photos
                  </button>
                )}
              </div>
            )}
            <div className="photo-tips">
              {count > 0 && (
                <p>
                  {touch ? "Tap" : "Click"} a photo to move or zoom it{count > 1 && (touch ? ", or hold and drag it to change places" : ", or drag it to change places")}.
                </p>
              )}
              <p>Clear faces work best. Use photos you have permission to share.</p>
              {count < frames.length && <small>JPG, PNG, WebP or iPhone HEIC, up to 15 MB each.</small>}
            </div>
          </div>
        </>
      )}

      <div role="status" className="photo-said">
        {missing && <p className="problem">{missing}</p>}
        {lost && !count && <p>The photos you added earlier are gone. They are kept on this device for up to 24 hours, so please add them again.</p>}
        {work.said.map((text) => (
          <p key={text} className="problem">
            {text}
          </p>
        ))}
        {adjusting === null && soft.length > 0 && (
          <p>
            {soft.length === 1
              ? `Photo ${soft[0]} is small and may look blurry in the video.`
              : `Photos ${soft.slice(0, -1).join(", ")} and ${soft.at(-1)} are small and may look blurry in the video.`}{" "}
            You can still use it.
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Lifts a photo out of its frame to put it in another one: at once with a mouse, after a short hold with a finger,
 * so that the page can still be scrolled. The photo follows the pointer exactly.
 */
function useLift(album: React.RefObject<HTMLElement | null>, here: boolean, swap: (from: number, to: number) => void) {
  const now = useRef<{ i: number; el: HTMLElement; x: number; y: number; up: boolean; timer?: ReturnType<typeof setTimeout>; to?: HTMLElement } | null>(null);
  /** The click that ends a lift does not open the photo. */
  const justMoved = useRef(false);

  const mark = (to: HTMLElement | undefined) => {
    const l = now.current!;
    if (l.to === to) return;
    l.to?.removeAttribute("data-over");
    to?.setAttribute("data-over", "");
    l.to = to;
  };
  const up = (pointer: number) => {
    const l = now.current;
    if (!l) return;
    l.up = true;
    l.el.setPointerCapture(pointer);
    l.el.dataset.up = "";
    l.el.style.transform = "scale(1.04)";
  };
  const end = (drop: boolean) => {
    const l = now.current;
    if (!l) return;
    clearTimeout(l.timer);
    if (l.up) {
      justMoved.current = true;
      setTimeout(() => (justMoved.current = false), 50);
      const to = l.to && Number(l.to.dataset.spot);
      mark(undefined);
      delete l.el.dataset.up;
      l.el.style.transform = "";
      // In its new frame the photo fades in, so here it must not travel back first
      if (drop && to !== undefined) {
        l.el.style.transition = "none";
        const { el } = l;
        requestAnimationFrame(() => (el.style.transition = ""));
        swap(l.i, to);
      }
    }
    now.current = null;
  };
  /**
   * Once a photo is lifted, the finger moves it and not the page. The browser asks for this as soon as the finger
   * touches the screen, so the album listens from the start.
   */
  useEffect(() => {
    const el = album.current;
    if (!el || !here) return;
    const hold = (e: TouchEvent) => now.current?.up && e.cancelable && e.preventDefault();
    // A finger that stops a gliding page does not lift anything: the browser keeps that touch for itself
    const start = (e: TouchEvent) => {
      if (e.cancelable || !now.current) return;
      clearTimeout(now.current.timer);
      now.current = null;
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", hold, { passive: false });
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", hold);
    };
  }, [album, here]);
  return {
    quiet: () => justMoved.current,
    on: (i: number) => ({
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        if (e.button || now.current) return;
        const { currentTarget: el, pointerId, clientX: x, clientY: y } = e;
        now.current = { i, el, x, y, up: false };
        if (e.pointerType === "mouse") return;
        now.current.timer = setTimeout(() => up(pointerId), 280);
      },
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        const l = now.current;
        if (!l) return;
        const [dx, dy] = [e.clientX - l.x, e.clientY - l.y];
        if (!l.up) {
          const far = Math.hypot(dx, dy);
          if (e.pointerType === "mouse" && far > 5) up(e.pointerId);
          else if (e.pointerType !== "mouse" && far > 10) end(false);
          if (!now.current?.up) return;
        }
        l.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
        const spots = [...l.el.closest(".album")!.querySelectorAll<HTMLElement>("[data-spot]")];
        mark(
          spots.find((s) => {
            const r = s.getBoundingClientRect();
            return !s.contains(l.el) && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
          }),
        );
      },
      onPointerUp: () => end(true),
      onPointerCancel: () => end(false),
      onDragStart: (e: React.DragEvent) => e.preventDefault(),
      onContextMenu: (e: React.MouseEvent) => now.current && e.preventDefault(),
    }),
  };
}
