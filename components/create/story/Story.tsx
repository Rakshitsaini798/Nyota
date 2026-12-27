"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { Language } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Draft } from "../draft";
import { InvitationCard } from "../InvitationCard";
import { Closing } from "./Closing";
import { EventScene } from "./EventScene";
import { CLOSING, scenesOf } from "./scenes";

type Props = {
  template: Template;
  draft: Draft;
  language: Language;
  filling?: boolean;
  lit?: string[];
  posing?: boolean;
  scene: string;
  onScene: (id: string) => void;
};

/**
 * Several events as a short story: the opening with the names, a scene for each event, and the closing. The scenes lie side
 * by side in the phone and are swiped, or tapped like a story: on the right for the next one, on the left for the one before.
 */
export function Story({ template, draft, language, filling, lit, posing, scene, onScene }: Props) {
  const scenes = scenesOf(draft);
  const order = scenes.map((s) => s.id).join(" ");
  const at = Math.max(
    0,
    scenes.findIndex((s) => s.id === scene),
  );
  const strip = useRef<HTMLDivElement>(null);
  const seen = useRef<{ at: number; order: string }>(undefined);
  /** Where it is on its way to by itself. What passes by until then is not the customer's choice. */
  const going = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = strip.current!;
    const was = seen.current;
    seen.current = { at, order };
    const left = at * el.clientWidth;
    if (Math.abs(el.scrollLeft - left) < 2) return;
    // The first time, and when the events change places, the scene is simply there
    const smooth = was && was.order === order && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    going.current = smooth ? at : null;
    el.scrollTo({ left, behavior: smooth ? "smooth" : "instant" });
  }, [at, order]);

  // The phone may have been hidden until now, or change its size
  useEffect(() => {
    const el = strip.current!;
    const watch = new ResizeObserver(() => el.scrollTo({ left: (seen.current?.at ?? 0) * el.clientWidth, behavior: "instant" }));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(rest.current), []);
  const turn = (to: number) => scenes[to] && onScene(scenes[to].id);
  return (
    <div
      ref={strip}
      className="story"
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        turn(at + (e.clientX < box.left + box.width / 3 ? -1 : 1));
      }}
      onScroll={(e) => {
        const el = e.currentTarget;
        clearTimeout(rest.current);
        rest.current = setTimeout(() => {
          if (!el.clientWidth) return;
          const now = Math.round(el.scrollLeft / el.clientWidth);
          if (going.current === null || going.current === now) turn(now);
          going.current = null;
        }, 90);
      }}
      onPointerDown={() => {
        going.current = null;
      }}
    >
      {scenes.map(({ id, event }) => (
        <div key={id} className="story-scene">
          {event ? (
            <EventScene {...{ event, language, filling, lit: id === scene ? lit : undefined }} />
          ) : id === CLOSING ? (
            <Closing {...{ template, draft, language, filling, lit }} />
          ) : (
            <InvitationCard {...{ template, draft, language, filling, lit, posing }} opening />
          )}
        </div>
      ))}
    </div>
  );
}
