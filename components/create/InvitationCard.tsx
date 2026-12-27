import { useRef } from "react";
import { hindi, marathi } from "@/components/deva";
import { Scene } from "@/components/Scene";
import type { FieldId } from "@/content/fields";
import { and, type Details, withExamples, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import type { Template } from "@/content/templates";
import { type Draft, lengthOf, photosIn } from "./draft";
import { Pages, pairsOf } from "./photos/Pages";
import { useFit } from "./useFit";

type Props = {
  template: Template;
  language: Language;
  draft: Draft;
  /** What is still missing is shown as a faint example, so the card is never half empty. */
  filling?: boolean;
  /** What the customer is filling in right now: these lines are softly highlighted. */
  lit?: string[];
};

/** The customer's words, and their photos, on the panel of their occasion. A sample layout, not the video. */
export function InvitationCard({ template, language, draft, filling = false, lit = [] }: Props) {
  const { code } = languageOf(language);
  const occasion = occasionOf(template.occasion);
  const { details } = draft;
  const shown: Details = filling ? withExamples(template.fields, details, code, lit) : details;
  const w = writeInvitation(template, shown, code);
  const asks = (id: FieldId) => template.fields.some((f) => f.id === id);
  /** Marks a line that is still an example, and the one that is being written. */
  const line = (id: FieldId) => ({ "data-faint": filling && !details[id]?.trim() ? "" : undefined, "data-lit": lit.includes(id) ? "" : undefined });
  const named: FieldId[] = asks("first") ? ["first", "second"].filter((id) => shown[id as FieldId]?.trim()).map((id) => id as FieldId) : [asks("name") ? "name" : asks("title") ? "title" : "hosts"];
  const by: FieldId[] = asks("family1") ? (["family1", "family2"] as const).filter((id) => shown[id]?.trim()) : ["hosts"];

  const longest = Math.max(1, ...w.names.map(lengthOf));
  const size = longest > 26 ? "xs" : longest > 17 ? "s" : longest > 11 ? "m" : "l";
  // The longest single word, so that it can be made small enough to stay on one line
  const word = Math.max(1, ...w.names.flatMap((name) => name.split(/\s+/)).map(lengthOf));
  const pairs = template.photos ? pairsOf(template.photos.frames, photosIn(template, draft)) : [];
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, code, pairs.length]));
  return (
    <div ref={card} className={`invite tone-${occasion.slug} ${code === "mr" ? marathi.variable : hindi.variable}`} lang={code} data-photos={pairs.length || undefined}>
      <div className="invite-art" data-lit={lit.includes("photos") ? "" : undefined}>
        {pairs.length ? <Pages pairs={pairs} space={1.36} /> : <Scene of={occasion.name} />}
      </div>
      <div className="invite-words">
        <p className="invite-head">{w.heading}</p>
        <p className="invite-names display" data-size={size} style={{ "--word": word } as React.CSSProperties}>
          <span {...line(named[0] ?? "first")}>{w.names[0]}</span>
          {w.names[1] && (
            <>
              {" "}
              <i>{and[code]}</i> <span {...line(named[1])}>{w.names[1]}</span>
            </>
          )}
        </p>
        {w.sub && (
          <p>
            <span {...line(asks("age") ? "age" : "years")}>{w.sub}</span>
          </p>
        )}
        {w.by && (
          <p className="invite-by">
            <small>{w.by.label}</small>
            {w.by.lines.map((text, i) => (
              <span key={i} {...line(by[i])}>
                {text}
              </span>
            ))}
          </p>
        )}
        <p className="invite-when">
          <span {...line("date")}>{w.date}</span>
          <span {...line("time")}>{w.time}</span>
        </p>
        <p className="invite-where">
          <span {...line("venue")}>{w.venue}</span>
          {w.place && <span {...line("place")}>{w.place}</span>}
        </p>
        {w.note && (
          <p className="invite-note">
            <span {...line("note")}>{w.note}</span>
          </p>
        )}
      </div>
    </div>
  );
}
