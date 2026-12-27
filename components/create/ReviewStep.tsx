import Link from "next/link";
import { FaqLink } from "@/components/FaqLink";
import { inOrder } from "@/content/events";
import type { FieldId } from "@/content/fields";
import { writeDate, writeTime } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { madeFor, priceOf, type Template } from "@/content/templates";
import { aloneIn, callEvent, type Draft, familyOf, fieldsOf, orderOf, photosIn, roleOf, wayOf } from "./draft";
import { Forgetting } from "./Forgetting";
import { Strip } from "./photos/Faces";
import { changeFor, type Go } from "./steps";

type Row = { name: string; value: React.ReactNode; empty?: string; edit: () => void };

export function ReviewStep({ template, draft, language, go, onRemoved }: { template: Template; draft: Draft; language: Language; go: Go; onRemoved: () => void }) {
  const photos = photosIn(template, draft).length;
  const fields = fieldsOf(template, draft);
  const row = (id: FieldId, name: string): Row[] => (fields.some((f) => f.id === id) ? [{ name, value: draft.details[id]?.trim(), edit: () => go("details", id) }] : []);
  const alone = aloneIn(template, draft);
  const rows: Row[] = [
    { name: "Language", value: languageOf(language).name, edit: () => go("details", "language") },
    alone
      ? { name: "The haldi of", value: roleOf(template, draft, alone), edit: () => go("details", "from") }
      : { name: "Invitation from", value: draft.from === "both" ? "Both of us" : familyOf(template, draft, draft.from), edit: () => go("details", "from") },
    ...orderOf(template, draft).flatMap((who) => [...row(who, roleOf(template, draft, who)), ...row(who === "first" ? "family1" : "family2", familyOf(template, draft, who))]),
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
            empty: "Without photos",
            edit: () => go("details", "photos"),
          },
        ]
      : []),
    ...inOrder(draft.events).map((e) => ({
      name: callEvent(e),
      value: (
        <>
          {[writeDate(e.date, "en"), e.time && writeTime(e.time, "en")].filter(Boolean).join(", ")}
          <br />
          {[e.venue.trim(), e.city.trim()].filter(Boolean).join(", ")}
        </>
      ),
      edit: () => go("details", { event: e.id }),
    })),
    ...row("note", "Your note"),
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
            {template.name}, for {madeFor(template).toLowerCase()}
          </dd>
          <dd>
            <Link href={changeFor(draft.events.length)} className="text-link">
              Change<span className="sr-only"> design</span>
            </Link>
          </dd>
        </div>
        {rows.map((r, i) => (
          <div key={i}>
            <dt>{r.name}</dt>
            <dd>{r.value || <span>{r.empty ?? "Left empty"}</span>}</dd>
            <dd>
              <button type="button" className="text-link" onClick={r.edit}>
                Edit<span className="sr-only"> {r.name}</span>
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
