"use client";

import { useEffect, useRef } from "react";
import type { Frame } from "@/content/photos";
import { type Placed, showDraft } from "../draft";
import { Framed, lay, looksSoft, openingOf, sizeOf } from "../photos/Framed";
import { bringIn } from "./bringIn";

const MOST = 3;
const between = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

/** Moves the photo by a distance, in the measures of its frame. It always covers the whole opening. */
function moved(frame: Frame, p: Placed, dx: number, dy: number): Placed {
  const o = openingOf(frame);
  const { w, h } = lay(frame, p);
  const part = (at: number, by: number, spare: number) => (spare < 0.5 ? at : between(at - by / spare, 0, 1));
  return { ...p, x: part(p.x, dx, w - o.w), y: part(p.y, dy, h - o.h) };
}

/** What is in the middle of the frame stays there. */
function zoomed(frame: Frame, p: Placed, to: number): Placed {
  const o = openingOf(frame);
  const [a, zoom] = [lay(frame, p), between(to, 1, MOST)];
  const b = lay(frame, { ...p, zoom });
  const part = (at: number, open: number, was: number, is: number) => (is - open < 0.5 ? at : between((((at * (was - open) + open / 2) / was) * is - open / 2) / (is - open), 0, 1));
  return { ...p, zoom, x: part(p.x, o.w, a.w, b.w), y: part(p.y, o.h, a.h, b.h) };
}

type Props = {
  frames: Frame[];
  photos: (Placed | null)[];
  at: number;
  change: (p: Placed) => void;
  move: (to: number) => void;
  replace: () => void;
  remove: () => void;
  done: () => void;
};

/** One photo, large: moved with a finger, the mouse or the arrow keys, and zoomed with the line, two fingers or a trackpad. */
export function Adjust({ frames, photos, at, change, move, replace, remove, done }: Props) {
  const frame = frames[at];
  const photo = photos[at]!;
  const stage = useRef<HTMLDivElement>(null);
  const latest = useRef(photo);
  useEffect(() => {
    latest.current = photo;
  }, [photo]);

  /** While something moves it is only shown. It is written down when it stops. */
  const show = (p: Placed) => {
    latest.current = p;
    showDraft({ photos: photos.map((old, i) => (i === at ? p : old)) });
  };
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  /** Measures of the frame in one pixel of the screen. */
  const unit = () => sizeOf(frame).w / stage.current!.querySelector("svg")!.getBoundingClientRect().width;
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
      show(zoomed(frame, latest.current, latest.current.zoom * Math.exp(-e.deltaY / 120)));
      clearTimeout(rest);
      rest = setTimeout(() => change(latest.current), 200);
    };
  });
  useEffect(() => {
    const el = stage.current!;
    const turn = (e: WheelEvent) => wheel.current?.(e);
    el.addEventListener("wheel", turn, { passive: false });
    el.focus({ preventScroll: true });
    bringIn(el.closest(".adjust")!);
    return () => el.removeEventListener("wheel", turn);
  }, []);

  const o = openingOf(frame);
  const soft = looksSoft(frame, photo);
  const step = (by: number) => change(zoomed(frame, photo, photo.zoom + by));
  return (
    <div className="adjust">
      <div
        ref={stage}
        className="adjust-stage"
        role="group"
        tabIndex={0}
        aria-label={`Photo ${at + 1} in its frame. Drag it, or use the arrow keys, to move it.`}
        onPointerDown={(e) => {
          if (e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }}
        onPointerMove={(e) => {
          const was = fingers.current.get(e.pointerId);
          if (!was) return;
          const [n, before, k] = [fingers.current.size, spread(), unit()];
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          // With two fingers each one moves it half as far
          let p = moved(frame, latest.current, ((e.clientX - was.x) * k) / n, ((e.clientY - was.y) * k) / n);
          if (before) p = zoomed(frame, p, (p.zoom * spread()) / before);
          show(p);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
          if (by) change(moved(frame, photo, (by[0] * o.w) / 25, (by[1] * o.h) / 25));
          else if (e.key === "+" || e.key === "=") step(0.1);
          else if (e.key === "-") step(-0.1);
          else return;
          e.preventDefault();
        }}
      >
        <div className="adjust-frame" data-form={frame.ratio}>
          <Framed frame={frame} photo={photo} loose />
        </div>
      </div>

      <div className="adjust-tools">
        <p className="adjust-tip">Drag the photo until it sits just right.</p>
        <div className="zoom">
          <label htmlFor="zoom">Zoom</label>
          <div>
            <button type="button" className="press" aria-label="Zoom out" disabled={photo.zoom <= 1} onClick={() => step(-0.2)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M2 8H14" />
              </svg>
            </button>
            <input
              id="zoom"
              type="range"
              min={100}
              max={MOST * 100}
              value={Math.round(photo.zoom * 100)}
              aria-valuetext={`${Math.round(photo.zoom * 100)} per cent`}
              style={{ "--part": (photo.zoom - 1) / (MOST - 1) } as React.CSSProperties}
              onChange={(e) => change(zoomed(frame, photo, +e.target.value / 100))}
            />
            <button type="button" className="press" aria-label="Zoom in" disabled={photo.zoom >= MOST} onClick={() => step(0.2)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M8 2V14M2 8H14" />
              </svg>
            </button>
          </div>
        </div>
        {frames.length > 1 && (
          <div className="seats" role="group" aria-label="Place in the album">
            <span aria-hidden="true">Place</span>
            <div>
              {frames.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className="press"
                  aria-pressed={i === at}
                  aria-label={`Place ${i + 1}${i !== at && photos[i] ? `, change with photo ${i + 1}` : ""}`}
                  onClick={() => i !== at && move(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
        <p className="adjust-more">
          <button type="button" className="text-link" onClick={replace}>
            Replace
          </button>
          <button type="button" className="text-link" onClick={remove}>
            Remove
          </button>
        </p>
        <p role="status" className="adjust-soft">
          {soft && (photo.zoom > 1.05 ? "This close, the photo may look blurry in the video." : "This photo is small and may look blurry in the video. You can still use it.")}
        </p>
        <button type="button" className="btn btn-line" onClick={done}>
          Done
        </button>
      </div>
    </div>
  );
}
