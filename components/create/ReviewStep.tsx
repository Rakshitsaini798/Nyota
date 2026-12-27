import Link from "next/link";
import { FaqLink } from "@/components/FaqLink";
import { writeDate, writeTime } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, type Template } from "@/content/templates";
import { type Draft, photosIn } from "./draft";
import { Forgetting } from "./Forgetting";
import { pairsOf, Strip } from "./photos/Pages";
import { choosing, type Go } from "./steps";

export function ReviewStep({ template, draft, language, go, onRemoved }: { template: Template; draft: Draft; language: Language; go: Go; onRemoved: () => void }) {
  const pairs = template.photos ? pairsOf(template.photos.frames, photosIn(template, draft)) : [];
  const rows: { name: string; value: React.ReactNode; edit: () => void }[] = [
    { name: "Language", value: languageOf(language).name, edit: () => go("details", "language") },
    ...template.fields.map((f) => {
      const value = (draft.details[f.id] ?? "").trim();
      return {
        name: f.full ?? f.label,
        value: value && (f.kind === "date" ? writeDate(value, "en") : f.kind === "time" ? writeTime(value, "en") : value),
        edit: () => go("details", f.id),
      };
    }),
  ];
  if (template.photos) {
    const value = pairs.length > 0 && (
      <>
        <Strip pairs={pairs} />
        <b className="sr-only">{pairs.length === 1 ? "One photo" : `${pairs.length} photos`}</b>
      </>
    );
    // In the order of the chapters: after the names
    rows.splice(rows.length - template.fields.filter((f) => f.group !== "names").length, 0, { name: "Photos", value, edit: () => go("details", "photos") });
  }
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
        {rows.map((r) => (
          <div key={r.name}>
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
          {pairs.length > 0 && " Your photos are only on this device, and are deleted 24 hours after you added them, the next time this website is open."}
        </p>
        <Forgetting onRemoved={onRemoved} />
      </div>
      <FaqLink />
    </>
  );
}
