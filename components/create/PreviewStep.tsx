import type { Field, FieldId } from "@/content/fields";
import { and, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Draft } from "./draft";
import type { Go } from "./steps";

/** The customer's words the way guests will read them, in large type, beside the card. */
export function PreviewStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: Go }) {
  const { code, name } = languageOf(language);
  const w = writeInvitation(template, draft.details, code);
  const parts: Record<Field["group"], string[]> = {
    Names: [w.names.join(` ${and[code]} `), w.sub, ...(!w.by ? [] : w.by.lines.length > 1 ? w.by.lines : [`${w.by.label}: ${w.by.lines[0]}`])],
    When: [w.date, w.time],
    Where: [w.venue, w.place],
    Message: [w.note],
  };
  const groups = (Object.keys(parts) as Field["group"][]).filter((g) => parts[g].some(Boolean));
  const first = (g: Field["group"]): FieldId => template.fields.find((f) => f.group === g)!.id;
  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Read it <em>once more</em>
      </h1>
      <p className="lead">These are your details in {name}, as your guests will read them. Check every spelling, the day and the time.</p>
      <dl className="aloud">
        {groups.map((g) => (
          <div key={g}>
            <dt>{g}</dt>
            <dd lang={code}>
              {parts[g].filter(Boolean).map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </dd>
            <dd>
              <button type="button" className="text-link" onClick={() => go("details", template.slug, first(g))}>
                Edit<span className="sr-only"> {g.toLowerCase()}</span>
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
