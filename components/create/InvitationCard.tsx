import { Tiro_Devanagari_Hindi, Tiro_Devanagari_Marathi } from "next/font/google";
import { Scene } from "@/components/Scene";
import { and, type Details, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import type { Template } from "@/content/templates";
import { lengthOf } from "./draft";

// The Devanagari partners of Newsreader. Each one draws its letters the way its own readers write them.
const hindi = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });
const marathi = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });

/** The customer's words on the panel of their occasion. A sample layout, not the video. */
export function InvitationCard({ template, language, details }: { template: Template; language: Language; details: Details }) {
  const { code } = languageOf(language);
  const occasion = occasionOf(template.occasion);
  const w = writeInvitation(template, details, code);
  const longest = Math.max(...w.names.map(lengthOf));
  const size = longest > 26 ? "xs" : longest > 17 ? "s" : longest > 11 ? "m" : "l";
  // The longest single word, so that it can be made small enough to stay on one line
  const word = Math.max(...w.names.flatMap((name) => name.split(/\s+/)).map(lengthOf));
  return (
    <div className={`invite invite-${template.shape === "9:16" ? "upright" : "wide"} tone-${occasion.slug} ${code === "mr" ? marathi.variable : hindi.variable}`} lang={code}>
      <Scene of={occasion.name} />
      <div className="invite-words">
        <p className="invite-head">{w.heading}</p>
        <p className="invite-names display" data-size={size} style={{ "--word": word } as React.CSSProperties}>
          <span>{w.names[0]}</span>
          {w.names[1] && (
            <>
              {" "}
              <i>{and[code]}</i> <span>{w.names[1]}</span>
            </>
          )}
        </p>
        {w.sub && <p>{w.sub}</p>}
        {w.by && (
          <p className="invite-by">
            <small>{w.by.label}</small>
            {w.by.lines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
        )}
        <p className="invite-when">
          <span>{w.date}</span>
          <span>{w.time}</span>
        </p>
        <p className="invite-where">
          <span>{w.venue}</span>
          {w.place && <span>{w.place}</span>}
        </p>
        {w.note && <p className="invite-note">{w.note}</p>}
      </div>
    </div>
  );
}
