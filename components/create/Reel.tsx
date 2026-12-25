"use client";

import { useEffect, useRef, useState } from "react";
import { type Template, videoOf } from "@/content/templates";
import { colourOf } from "./colours";
import { Drawing } from "./Drawing";

/** The sound stays as the customer left it when they look at another template. */
let loud = false;

/**
 * A template's video on the Create page. Until there is one, its frame is a flat colour with a small
 * drawing for the occasion, in the real shape of the video.
 *
 * "card" plays silently while `play` is on, "stage" has play, pause and sound, and "thumb" is a still.
 */
export function Reel({ template, kind, play = false }: { template: Template; kind: "card" | "stage" | "thumb"; play?: boolean }) {
  const video = videoOf(template);
  const [failed, setFailed] = useState(false);
  const { back, line } = colourOf(template);
  return (
    <div className="reel" data-shape={template.shape} data-kind={kind} style={{ background: back, color: line }}>
      {video.src && !failed ? (
        kind === "stage" ? (
          <Player key={video.src} {...video} play={play} onFail={() => setFailed(true)} />
        ) : (
          <Silent key={video.src} {...video} play={play} onFail={() => setFailed(true)} />
        )
      ) : (
        <>
          <Drawing of={template.occasion} />
          {failed && kind !== "thumb" && <p>This video could not load</p>}
        </>
      )}
    </div>
  );
}

type Part = { title: string; src: string; poster: string; play: boolean; onFail: () => void };

/** On a card: a still that plays, without sound, while the mouse is on it. */
function Silent({ title, src, poster, play, onFail }: Part) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (play && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else if (!el.paused) {
      el.pause();
      el.currentTime = 0;
    }
  }, [play]);
  return <video ref={ref} src={src} poster={poster || undefined} aria-label={title} muted loop playsInline preload={poster ? "none" : "metadata"} onError={onFail} />;
}

/** The large preview. It starts by itself, without sound, and only while it can be seen. */
function Player({ title, src, poster, play, onFail }: Part) {
  const ref = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);
  /** Loaded once it has been seen, and then kept. */
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(loud);
  /** What the customer pressed, or null while they have not. */
  const choice = useRef<boolean | null>(null);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([e]) => {
        setSeen(e.isIntersecting);
        if (e.isIntersecting) setLoaded(true);
      },
      { threshold: 0.2 },
    );
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);

  const start = () => {
    const el = ref.current!;
    el.play().catch((e: Error) => {
      // Some browsers only start a video by itself without sound
      if (e.name !== "NotAllowedError" || el.muted) return;
      el.muted = true;
      setSound(false);
      el.play().catch(() => {});
    });
  };
  useEffect(() => {
    if (seen && play && (choice.current ?? !matchMedia("(prefers-reduced-motion: reduce)").matches)) start();
    else ref.current!.pause();
  }, [seen, play]);
  useEffect(() => {
    ref.current!.muted = !sound;
  }, [sound]);

  const toggle = () => {
    choice.current = ref.current!.paused;
    if (choice.current) start();
    else ref.current!.pause();
  };
  return (
    <>
      <video
        ref={ref}
        src={loaded ? src : undefined}
        poster={poster || undefined}
        aria-label={title}
        muted
        loop
        playsInline
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={onFail}
      />
      <div className="reel-buttons">
        <button type="button" className="press" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M4.2 3h3.2v12H4.2zM10.6 3h3.2v12h-3.2z" /> : <path d="M5 2.6L15 9L5 15.4z" />}
          </svg>
        </button>
        <button
          type="button"
          className="press"
          aria-label="Sound"
          aria-pressed={sound}
          onClick={() => {
            loud = !sound;
            setSound(!sound);
          }}
        >
          <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 6.6H4.8L9 3V15L4.8 11.4H2Z" fill="currentColor" />
            <path d={sound ? "M12.2 6.4Q14 9 12.2 11.6M15 4Q18.4 9 15 14" : "M13 6.6L17.8 11.4M17.8 6.6L13 11.4"} />
          </svg>
        </button>
      </div>
    </>
  );
}
