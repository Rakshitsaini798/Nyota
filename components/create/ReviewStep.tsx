import Link from "next/link";
import { FaqLink } from "@/components/FaqLink";
import type { FieldId } from "@/content/fields";
import { writeDate, writeTime } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, type Template } from "@/content/templates";
import { type Draft, familyOf, orderOf, photosIn, roleOf, wayOf } from "./draft";
import { Forgetting } from "./Forgetting";
import { Strip } from "./photos/Faces";
import { choosing, type Go } from "./steps";

type Row = { name: string; value: React.ReactNode; edit: () => void };

export function ReviewStep({ template, draft, language, go, onRemoved }: { template: Template; draft: Draft; language: Language; go: Go; onRemoved: () => void }) {
  const photos = photosIn(template, draft).length;
  const row = (id: FieldId, name?: string): Row[] => {
    const f = template.fields.find((f) => f.id === id);
    if (!f) return [];
    const value = (draft.details[id] ?? "").trim();
    return [{ name: name ?? f.label, value: value && (f.kind === "date" ? writeDate(value, "en") : f.kind === "time" ? writeTime(value, "en") : value), edit: () => go("details", id) }];
  };
  const two = template.fields.some((f) => f.id === "second");
  const rows: Row[] = [
    { name: "Language", value: languageOf(language).name, edit: () => go("details", "language") },
    ...(two && template.occasion !== "anniversaries"
      ? [{ name: "Invitation from", value: draft.from === "both" ? "Both of us" : familyOf(template, draft, draft.from), edit: () => go("details", "from") }]
      : []),
    ...(two ? orderOf(draft).flatMap((who) => [...row(who, roleOf(template, draft, who)), ...row(who === "first" ? "family1" : "family2", familyOf(template, draft, who))]) : []),
    ...template.fields.filter((f) => f.group === "names" && !["first", "second", "family1", "family2"].includes(f.id)).flatMap((f) => row(f.id)),
    ...(wayOf(template, draft)
      ? [
          {
            name: photos === 1 ? "Photo" : "Photos",
            value: photos > 0 && (
              <>
                <Strip template={template} draft={draft} />
                <b className="sr-only">{photos === 1 ? "One photo" : "Two photos"}</b>
              </>
            ),
            edit: () => go("details", "photos"),
          },
        ]
      : []),
    ...template.fields.filter((f) => f.group !== "names").flatMap((f) => row(f.id)),
  ];
  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Review <em>everything</em>
      </h1>
      <dl className="sheet">
        <div>
          <dt>Design</dt>
          <dd>
            {template.name}, for {occasionOf(template.occasion).name.toLowerCase()}
          </dd>
          <dd>
            <Link href={choosing.change} className="text-link">
              Change<span className="sr-only"> design</span>
            </Link>
          </dd>
        </div>
        {rows.map((r, i) => (
          <div key={i}>
            <dt>{r.name}</dt>
            <dd>{r.value || <span>{r.name === "Photos" ? "Without photos" : "Left empty"}</span>}</dd>
            <dd>
              <button type="button" className="text-link" onClick={r.edit}>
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
      {/* On a computer this stands in the preview, where the button of the other steps is */}
      <section className="stop stop-end">
        <h2 className="display">Ordering is not connected yet</h2>
        <p>This is as far as you can go today. No order has been placed, and there is nothing to pay.</p>
      </section>
      <div className="kept">
        <p>
          Nothing has been sent to anyone. Your words are only in this browser tab, and closing it clears them.
          {Object.keys(draft.photos).length > 0 && " Your photos are only on this device, and are deleted 24 hours after you added them, the next time this website is open."}
        </p>
        <Forgetting onRemoved={onRemoved} />
      </div>
      <FaqLink />
    </>
  );
}
