import type { FieldId } from "@/content/fields";
import { writeDate, writeTime } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, shapeOf, type Template } from "@/content/templates";
import type { Draft } from "./draft";
import type { Step } from "./steps";

type Go = (step: Step, slug?: string, field?: FieldId | "language") => void;

export function ReviewStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: Go }) {
  const rows: { name: string; value: string; edit: () => void }[] = [
    { name: "Template", value: `${template.name}, for ${occasionOf(template.occasion).name.toLowerCase()}`, edit: () => go("template") },
    { name: "Video shape", value: `${shapeOf(template).name}, ${template.shape}`, edit: () => go("template") },
    { name: "Language", value: languageOf(language).name, edit: () => go("details", template.slug, "language") },
    ...template.fields.map((f) => {
      const value = (draft.details[f.id] ?? "").trim();
      return {
        name: f.label,
        value: value && (f.kind === "date" ? writeDate(value, "en") : f.kind === "time" ? writeTime(value, "en") : value),
        edit: () => go("details", template.slug, f.id),
      };
    }),
  ];
  return (
    <>
      <h2 className="display" tabIndex={-1}>
        Review <em>everything</em>
      </h2>
      <div className="desk">
        <dl className="sheet">
          {rows.map((r) => (
            <div key={r.name}>
              <dt>{r.name}</dt>
              <dd>{r.value || <span>Left empty</span>}</dd>
              <dd>
                <button type="button" onClick={r.edit}>
                  Edit<span className="sr-only"> {r.name.toLowerCase()}</span>
                </button>
              </dd>
            </div>
          ))}
          {priceOf(template) && (
            <div>
              <dt>Price</dt>
              <dd>{priceOf(template)}</dd>
            </div>
          )}
        </dl>
        <section className="stop" aria-labelledby="stop">
          <h3 id="stop" className="display">
            Ordering is not connected yet
          </h3>
          <p>This is as far as you can go today. No order has been placed, and there is nothing to pay.</p>
          <p>Your details are only in this browser tab. They have not been sent to anyone, and closing the tab clears them.</p>
          <button type="button" className="btn btn-line" onClick={() => go("preview")}>
            Back to the preview
          </button>
        </section>
      </div>
    </>
  );
}
