"use client";

import { useEffect, useRef, useState } from "react";
import type { Seat } from "@/content/photos";
import { type Placed, showDraft, draftNow } from "../draft";
import { bringIn } from "../chapters/bringIn";
import { Framed } from "../photos/Framed";
import type { Figure } from "../photos/figures";
import { type Form, looksSoft, MOST_ZOOM, moved, shapes, zoomed } from "../photos/frames";
import { TOUCH, useMedia } from "../useMedia";
import { inSight } from "./inSight";

export type FrameWork = {
  opening: Seat[];
  /** The frame a photo is held over. */
  over: Seat | "any" | null;
  /** The frame that is its own editor now. */
  adjusting: Seat | null;
  adjust: (seat: Seat | null) => void;
  pick: (seat: Seat, camera?: boolean) => void;
  change: (seat: Seat, photo: Placed) => void;
  remove: (seat: Seat) => void;
};

type Props = {
  seat: Seat;
  form: Form;
  figure: Figure;
  photo?: Placed;
  /** Whose photo it is, for screen readers: "Meera", "the two of you". */
  of: string;
  work: FrameWork;
};

/** One frame: a figure and "Add photo", then the photo, and while it is adjusted, its own editor. */
export function Portrait({ seat, form, figure, photo, of, work }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const busy = work.opening.includes(seat);
  const adjusting = work.adjusting === seat && !!photo;
  const touch = useMedia(TOUCH);
  const { w, h } = shapes[form];

  // The menu closes with a press anywhere else
  useEffect(() => {
    if (!menu) return;
    box.current?.querySelector<HTMLElement>(".niche-menu button")?.focus({ preventScroll: true });
    inSight(box.current?.querySelector(".niche-menu"));
    const away = (e: Event) => e.target instanceof Node && !box.current?.contains(e.target) && setMenu(false);
    addEventListener("pointerdown", away);
    addEventListener("focusin", away);
    return () => {
      removeEventListener("pointerdown", away);
      removeEventListener("focusin", away);
    };
  }, [menu]);
  const back = () => requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(".niche-open")?.focus({ preventScroll: true }));
  const choose = (act: () => void) => () => {
    setMenu(false);
    act();
  };

  return (
    <div
      ref={box}
      className="niche"
      data-seat={seat}
      data-form={form}
      data-full={photo ? "" : undefined}
      data-adjusting={adjusting ? "" : undefined}
      data-over={work.over === seat || (work.over === "any" && !photo) ? "" : undefined}
      style={{ aspectRatio: `${w} / ${h}` }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !menu) return;
        setMenu(false);
        back();
      }}
    >
      {adjusting ? (
        <Editor
          {...{ form, photo, of }}
          show={(p) => showDraft({ photos: { ...draftNow().photos, [seat]: p } })}
          change={(p) => work.change(seat, p)}
          done={() => {
            work.adjust(null);
            back();
          }}
        />
      ) : (
        <button
          type="button"
          className="niche-open"
          aria-label={photo ? `Edit the photo of ${of}` : `Add a photo of ${of}`}
          aria-busy={busy}
          aria-expanded={photo ? menu : undefined}
          onClick={() => (photo ? setMenu(!menu) : work.pick(seat))}
        >
          <Framed form={form} photo={photo} figure={figure} />
          <span className="niche-pill" data-quiet={photo ? "" : undefined}>
            {busy ? "Opening…" : photo ? "Edit" : "Add photo"}
          </span>
        </button>
      )}
      {menu && photo && !adjusting && (
        <div className="niche-menu" role="group" aria-label={`The photo of ${of}`}>
          <button type="button" onClick={choose(() => work.adjust(seat))}>
            Adjust
          </button>
          <button type="button" onClick={choose(() => work.pick(seat))}>
            Replace
          </button>
          {touch && (
            <button type="button" onClick={choose(() => work.pick(seat, true))}>
              Take a new one
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              work.remove(seat);
              back();
            }}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}

type EditorProps = { form: Form; photo: Placed; of: string; show: (p: Placed) => void; change: (p: Placed) => void; done: () => void };

/** The photo in its frame, moved with a finger, the mouse or the arrow keys, and zoomed with the line, two fingers or a trackpad. */
function Editor({ form, photo, of, show, change, done }: EditorProps) {
  const stage = useRef<HTMLDivElement>(null);
  const latest = useRef(photo);
  useEffect(() => {
    latest.current = photo;
  }, [photo]);
  /** The words that say what to do go away once it has been done. */
  const [touched, setTouched] = useState(false);

  /** While something moves it is only shown. It is written down when it stops. */
  const move = (p: Placed) => {
    latest.current = p;
    show(p);
  };
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  /** Measures of the frame in one pixel of the screen. */
  const unit = () => shapes[form].w / stage.current!.getBoundingClientRect().width;
  const spread = () => {
    const [a, b] = [...fingers.current.values()];
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  const stop = (e: React.PointerEvent) => {
    if (fingers.current.delete(e.pointerId) && !fingers.current.size) change(latest.current);
  };

  const wheel = useRef<(e: WheelEvent) => void>(undefined);
  useEffect(() => {
    let rest: ReturnType<typeof setTimeout>;
    wheel.current = (e) => {
      // Two fingers on a trackpad. A plain wheel still scrolls the page
      if (!e.ctrlKey) return;
      e.preventDefault();
      move(zoomed(form, latest.current, latest.current.zoom * Math.exp(-e.deltaY / 120)));
      clearTimeout(rest);
      rest = setTimeout(() => change(latest.current), 200);
    };
  });
  useEffect(() => {
    const el = stage.current!;
    const turn = (e: WheelEvent) => wheel.current?.(e);
    el.addEventListener("wheel", turn, { passive: false });
    el.focus({ preventScroll: true });
    bringIn(el.closest("[data-who]") ?? el);
    return () => el.removeEventListener("wheel", turn);
  }, []);

  const { hole } = shapes[form];
  return (
    <>
      <div
        ref={stage}
        className="niche-stage"
        role="group"
        tabIndex={0}
        aria-label={`The photo of ${of} in its frame. Drag it, or use the arrow keys, to move it. Plus and minus zoom.`}
        onPointerDown={(e) => {
          if (e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          setTouched(true);
        }}
        onPointerMove={(e) => {
          const was = fingers.current.get(e.pointerId);
          if (!was) return;
          const [n, before, k] = [fingers.current.size, spread(), unit()];
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          // With two fingers each one moves it half as far
          let p = moved(form, latest.current, ((e.clientX - was.x) * k) / n, ((e.clientY - was.y) * k) / n);
          if (before) p = zoomed(form, p, (p.zoom * spread()) / before);
          move(p);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
          if (by) change(moved(form, photo, (by[0] * hole.w) / 25, (by[1] * hole.h) / 25));
          else if (e.key === "+" || e.key === "=") change(zoomed(form, photo, photo.zoom + 0.1));
          else if (e.key === "-") change(zoomed(form, photo, photo.zoom - 0.1));
          else if (e.key === "Enter" || e.key === "Escape") done();
          else return;
          e.preventDefault();
          setTouched(true);
        }}
      >
        <Framed form={form} photo={photo} />
        <span className="niche-pill niche-tip" data-gone={touched ? "" : undefined} aria-hidden="true">
          Drag to move
        </span>
      </div>
      <div className="niche-tools">
        <input
          type="range"
          aria-label="Zoom"
          min={100}
          max={MOST_ZOOM * 100}
          value={Math.round(photo.zoom * 100)}
          aria-valuetext={`${Math.round(photo.zoom * 100)} per cent`}
          style={{ "--part": (photo.zoom - 1) / (MOST_ZOOM - 1) } as React.CSSProperties}
          onChange={(e) => change(zoomed(form, photo, +e.target.value / 100))}
        />
        <button type="button" className="btn" onClick={done}>
          Done
        </button>
      </div>
      <p role="status" className="sr-only">
        {looksSoft(form, photo) && "This close, the photo may look blurry in the video."}
      </p>
    </>
  );
}
