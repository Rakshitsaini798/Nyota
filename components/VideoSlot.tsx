"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/content/videos";

type Props = {
  video: Video;
  /** What the empty slot says, e.g. "Hero video". The ratio is added. */
  label: string;
  className?: string;
};

/**
 * One video frame. Empty until the video has a `src`; the space is reserved
 * either way, so nothing moves when a video is added.
 */
export function VideoSlot({ video, label, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  const empty = !video.src || failed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-rim bg-blush ${className}`}
      style={{ aspectRatio: video.ratio.replace(":", " / ") }}
    >
      {empty ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-3 text-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--color-wine-deep)" aria-hidden="true">
            <circle cx="24" cy="24" r="23" strokeWidth="1" />
            <path d="M20 16.5L32 24L20 31.5Z" strokeWidth="1.25" strokeLinejoin="round" />
          </svg>
          <p className="text-[13px] leading-snug text-wine-deep">
            {failed ? "This video could not load" : `${label}, ${video.ratio}`}
          </p>
        </div>
      ) : (
        <Player key={video.src} video={video} onFail={() => setFailed(true)} />
      )}
    </div>
  );
}

function Player({ video, onFail }: { video: Video; onFail: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  /** The visitor's own choice; null until they press the control. */
  const choice = useRef<boolean | null>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const load = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    const show = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    load.observe(el);
    show.observe(el);
    return () => {
      load.disconnect();
      show.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = ref.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (near && visible && (choice.current ?? !calm)) el.play().catch(() => {});
    else el.pause();
  }, [near, visible]);

  const toggle = () => {
    const el = ref.current!;
    choice.current = el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        src={near ? video.src : undefined}
        poster={near && video.poster ? video.poster : undefined}
        aria-label={video.title}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={onFail}
      />
      <button
        type="button"
        className="press absolute right-3 bottom-3 z-2 flex size-11 items-center justify-center rounded-full border border-rim bg-white text-ink"
        aria-label={`${playing ? "Pause" : "Play"} ${video.title}`}
        onClick={toggle}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 3h2.5v10H4zM9.5 3H12v10H9.5z" /> : <path d="M5 2.8L13 8L5 13.2z" />}
        </svg>
      </button>
    </>
  );
}
