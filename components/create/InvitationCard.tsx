import { useRef } from "react";
import { Tiro_Devanagari_Hindi, Tiro_Devanagari_Marathi } from "next/font/google";
import { Scene } from "@/components/Scene";
import type { FieldId } from "@/content/fields";
import { and, type Details, withExamples, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import type { Template } from "@/content/templates";
import { lengthOf } from "./draft";
import { useFit } from "./useFit";

// The Devanagari partners of Newsreader. Each one draws its letters the way its own readers write them.
const hindi = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });
const marathi = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });

/**
 * The customer's words on the panel of their occasion. A sample layout, not the video.
 * While `filling`, what is still missing is shown as a faint example, so the card is never half empty.
 */
export function InvitationCard({ template, language, details, filling = false }: { template: Template; language: Language; details: Details; filling?: boolean }) {
  const { code } = languageOf(language);
  const occasion = occasionOf(template.occasion);
  const w = writeInvitation(template, filling ? withExamples(template.fields, details, code) : details, code);
  /** Marks a line that is still an example. */
  const faint = (id: FieldId) => (filling && !details[id]?.trim() ? "" : undefined);
  const asks = (id: FieldId) => template.fields.some((f) => f.id === id);
  const named: FieldId[] = asks("first") ? ["first", "second"] : [asks("name") ? "name" : asks("title") ? "title" : "hosts"];
  const by: FieldId[] = asks("family1") ? (["family1", "family2"] as const).filter((id) => !filling || details[id]?.trim() || template.fields.some((f) => f.id === id && !f.optional)) : ["hosts"];

  const longest = Math.max(1, ...w.names.map(lengthOf));
  const size = longest > 26 ? "xs" : longest > 17 ? "s" : longest > 11 ? "m" : "l";
  // The longest single word, so that it can be made small enough to stay on one line
  const word = Math.max(1, ...w.names.flatMap((name) => name.split(/\s+/)).map(lengthOf));
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, code]));
  return (
    <div ref={card} className={`invite invite-${template.shape === "9:16" ? "upright" : "wide"} tone-${occasion.slug} ${code === "mr" ? marathi.variable : hindi.variable}`} lang={code}>
      <Scene of={occasion.name} />
      <div className="invite-words">
        <p className="invite-head">{w.heading}</p>
        <p className="invite-names display" data-size={size} style={{ "--word": word } as React.CSSProperties}>
          <span data-faint={faint(named[0])}>{w.names[0]}</span>
          {w.names[1] && (
            <>
              {" "}
              <i>{and[code]}</i> <span data-faint={faint(named[1])}>{w.names[1]}</span>
            </>
          )}
        </p>
        {w.sub && <p>{w.sub}</p>}
        {w.by && (
          <p className="invite-by">
            <small>{w.by.label}</small>
            {w.by.lines.map((line, i) => (
              <span key={i} data-faint={faint(by[i])}>
                {line}
              </span>
            ))}
          </p>
        )}
        <p className="invite-when">
          <span data-faint={faint("date")}>{w.date}</span>
          <span data-faint={faint("time")}>{w.time}</span>
        </p>
        <p className="invite-where">
          <span data-faint={faint("venue")}>{w.venue}</span>
          {w.place && <span>{w.place}</span>}
        </p>
        {w.note && <p className="invite-note">{w.note}</p>}
      </div>
    </div>
  );
}
