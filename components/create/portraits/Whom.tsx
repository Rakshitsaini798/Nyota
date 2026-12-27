"use client";

import { useEffect, useRef, useState } from "react";
import type { OccasionSlug } from "@/content/occasions";
import { type Person, saveDraft } from "../draft";
import { inSight } from "./inSight";

/** "Bride" above a name. A press opens the other words to choose from, or the customer's own one, so that every couple is at home here. */
export function Whom({ who, role, roles, occasion }: { who: Person; role: string; roles: { first?: string; second?: string }; occasion: OccasionSlug }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const words = occasion === "anniversaries" ? ["Wife", "Husband", "Partner"] : ["Bride", "Groom", "Partner"];
  const set = (word: string) => saveDraft({ roles: { ...roles, [who]: word } });
  const close = () => {
    setOpen(false);
    box.current?.querySelector("button")?.focus({ preventScroll: true });
  };
  useEffect(() => {
    if (!open) return;
    const words = box.current!.querySelector<HTMLElement>(".whom-words")!;
    (words.querySelector<HTMLElement>("[aria-pressed='true']") ?? words.querySelector("button"))?.focus({ preventScroll: true });
    inSight(words);
    const away = (e: Event) => e.target instanceof Node && !box.current?.contains(e.target) && setOpen(false);
    addEventListener("pointerdown", away);
    addEventListener("focusin", away);
    return () => {
      removeEventListener("pointerdown", away);
      removeEventListener("focusin", away);
    };
  }, [open]);
  return (
    <div ref={box} className="whom" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      <button type="button" className="whom-now press" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{role}</span>
        <span className="sr-only">. Change this word</span>
      </button>
      {open && (
        <div className="whom-words" role="group" aria-label="What should stand above the name?">
          <p>
            {words.map((word) => (
              <button
                key={word}
                type="button"
                aria-pressed={role === word}
                onClick={() => {
                  set(word);
                  close();
                }}
              >
                {word}
              </button>
            ))}
          </p>
          <input
            type="text"
            aria-label="Your own word"
            placeholder="Or your own word"
            maxLength={16}
            autoComplete="off"
            value={words.includes(role) ? "" : role}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              e.stopPropagation();
              close();
            }}
          />
          <small>Only you see this word. It is not on the invitation.</small>
        </div>
      )}
    </div>
  );
}
