/* eslint-disable @next/next/no-img-element -- a picture of a brochure scene, already cut to size */
import { useRef } from "react";
import { hindi, marathi } from "@/components/deva";
import { type Event, eventTypeOf } from "@/content/events";
import { eventWithExamples, writeEvent } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { lengthOf } from "../draft";
import { useFit } from "../useFit";

/** One event of the story: its scene from the folding invitation, and under it when and where. */
export function EventScene({ event, language, filling = false, lit = [] }: { event: Event; language: Language; filling?: boolean; lit?: string[] }) {
  const { code } = languageOf(language);
  const w = writeEvent(filling ? eventWithExamples(event, code, lit) : event, code);
  const line = (id: "name" | "date" | "time" | "venue" | "city") => ({
    "data-faint": filling && !event[id].trim() && (id !== "name" || event.type === "other") ? "" : undefined,
    "data-lit": lit.includes(id) ? "" : undefined,
  });
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, code]));
  const long = lengthOf(w.name);
  const word = Math.max(1, ...w.name.split(/\s+/).map(lengthOf));
  const of = eventTypeOf(event.type)?.occasion ?? "other";
  return (
    <div ref={card} className={`invite invite-event tone-${of} ${code === "mr" ? marathi.variable : hindi.variable}`} lang={code}>
      <div className="invite-scene">
        <img src={`/event-scenes/${of}.webp`} width={900} height={957} alt="" decoding="async" draggable={false} />
      </div>
      <div className="invite-words">
        <p className="invite-names display" data-size={long > 17 ? "s" : long > 11 ? "m" : "l"} style={{ "--word": word, "--all": 1 } as React.CSSProperties}>
          <span {...line("name")}>{w.name}</span>
        </p>
        <p className="invite-when">
          {w.date && <span {...line("date")}>{w.date}</span>}
          {w.time && <span {...line("time")}>{w.time}</span>}
        </p>
        <p className="invite-where">
          {w.venue && <span {...line("venue")}>{w.venue}</span>}
          {w.city && <span {...line("city")}>{w.city}</span>}
        </p>
      </div>
    </div>
  );
}
