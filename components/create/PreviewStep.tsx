import type { ChapterId } from "@/content/chapters";
import { chaptersFor } from "@/content/chapters";
import { and, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { type Draft, photosIn } from "./draft";
import { pairsOf, Strip } from "./photos/Pages";
import type { Go } from "./steps";

/** The customer's words the way guests will read them, in large type, beside the card. */
export function PreviewStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: Go }) {
  const { code, name } = languageOf(language);
  const w = writeInvitation(template, draft.details, code);
  const pairs = template.photos ? pairsOf(template.photos.frames, photosIn(template, draft)) : [];
  const parts: Record<ChapterId, string[]> = {
    names: [w.names.join(` ${and[code]} `), w.sub, ...(!w.by ? [] : w.by.lines.length > 1 ? w.by.lines : [`${w.by.label}: ${w.by.lines[0]}`])],
    photos: [],
    day: [w.date, w.time],
    place: [w.venue, w.place],
    note: [w.note],
  };
  const chapters = chaptersFor(template.occasion, pairs.length > 0).filter((c) => c.id === "photos" || parts[c.id].some(Boolean));
  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Read it <em>once more</em>
      </h1>
      <p className="lead">These are your details in {name}, as your guests will read them. Check every spelling, the day and the time.</p>
      <dl className="aloud">
        {chapters.map((c) => (
          <div key={c.id}>
            <dt>{c.short}</dt>
            <dd lang={code}>
              {c.id === "photos" && <Strip pairs={pairs} />}
              {parts[c.id].filter(Boolean).map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </dd>
            <dd>
              <button type="button" className="text-link" onClick={() => go("details", c.id === "photos" ? c.id : template.fields.find((f) => f.group === c.id)!.id)}>
                Edit<span className="sr-only"> {c.short.toLowerCase()}</span>
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
