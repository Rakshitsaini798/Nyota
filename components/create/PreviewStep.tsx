import type { FieldId } from "@/content/fields";
import { inOrder } from "@/content/events";
import { and, writeEvent, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { callEvent, type Draft, fieldsOf, orderOf, photosIn } from "./draft";
import { Strip } from "./photos/Faces";
import type { Go, Spot } from "./steps";

/** The customer's words the way guests will read them, in large type, beside the sample. Each event has its own part. */
export function PreviewStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: Go }) {
  const { code, name } = languageOf(language);
  const w = writeInvitation(fieldsOf(template, draft), draft.details, code, draft.turned);
  const by = !w.by ? [] : w.by.lines.length > 1 ? w.by.lines.map((l) => l.text) : [`${w.by.label}: ${w.by.lines[0].text}`];
  const parts: { key: string; name: string; /** For screen readers, if it says more. */ of?: string; lines: string[]; edit: Spot; photos?: boolean }[] = [
    { key: "names", name: "Names", lines: [w.names.map((n) => n.text).join(` ${and[code]} `), ...by], edit: orderOf(template, draft)[0] as FieldId, photos: photosIn(template, draft).length > 0 },
    ...inOrder(draft.events).map((event, i, all) => {
      const e = writeEvent(event, code);
      // The name stands in the text itself, in the language of the invitation
      return {
        key: event.id,
        name: all.length > 1 ? `Event ${i + 1}` : "Event",
        of: callEvent(event),
        lines: [e.name, [e.date, e.time].filter(Boolean).join(", "), e.venue, e.city],
        edit: { event: event.id },
      };
    }),
    { key: "note", name: "Note", lines: [w.note], edit: "note" as const },
  ];
  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Read it <em>once more</em>
      </h1>
      <p className="lead">These are your details in {name}, as your guests will read them. Check every spelling, every day and every time.</p>
      <dl className="aloud">
        {parts
          .filter((p) => p.lines.some(Boolean))
          .map((p) => (
            <div key={p.key}>
              <dt>{p.name}</dt>
              <dd lang={code}>
                {p.photos && <Strip template={template} draft={draft} />}
                {p.lines.filter(Boolean).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </dd>
              <dd>
                <button type="button" className="text-link" onClick={() => go("details", p.edit)}>
                  Edit<span className="sr-only"> {p.of ?? p.name}</span>
                </button>
              </dd>
            </div>
          ))}
      </dl>
    </>
  );
}
