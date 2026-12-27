import type { ReactNode } from "react";
import { Scene } from "@/components/Scene";
import { type Field, fieldsFor } from "@/content/fields";
import { and, withExamples, writeInvitation } from "@/content/invitation";
import { occasionOf } from "@/content/occasions";

const fields: Field[] = fieldsFor.weddings;
const example = (id: Field["id"]) => fields.find((f) => f.id === id)!.example!.en;
// The same examples and the same words as in Create, so this never promises more than Create does
const typed = withExamples(fields, { family1: example("family1"), family2: example("family2"), place: example("place") }, "en");
const w = writeInvitation({ occasion: "weddings", fields }, typed, "en");
const label = (id: Field["id"]) => fields.find((f) => f.id === id)!.label;

/** What is typed, and where it stands on the invitation. Each pair shares a row, and a thread. */
const rows = [
  {
    key: "names",
    form: [
      ["first", typed.first],
      ["second", typed.second],
    ] as const,
    card: w.names.map((n) => n.text),
  },
  {
    key: "by",
    form: [
      ["family1", typed.family1],
      ["family2", typed.family2],
    ] as const,
    card: w.by!.lines.map((l) => l.text),
  },
  {
    key: "when",
    form: [
      ["date", w.date.replace(/^\w+, /, "")],
      ["time", w.time],
    ] as const,
    card: [w.date, w.time],
  },
  {
    key: "where",
    form: [
      ["venue", typed.venue],
      ["place", typed.place],
    ] as const,
    card: [w.venue, w.place],
  },
];

/** One set of sample details, on its way from the form to the invitation. `children` is the heading, beside the picture on the card. */
export const Trail = ({ children }: { children: ReactNode }) => (
  <div className="trail">
    <div className="trail-form" role="group" aria-labelledby="typed" data-rise="">
      <div className="trail-head">
        {children}
        <h3 id="typed" className="display">
          What you type
        </h3>
      </div>
      {rows.map((r) => (
        <dl key={r.key} className={`trail-${r.key}`}>
          {r.form.map(([id, value]) => (
            <div key={id}>
              <dt>{label(id)}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
    <div className="trail-card tone-weddings" role="group" aria-labelledby="read" data-rise="" data-step="320">
      <h3 id="read" className="sr-only">
        What your guests read
      </h3>
      <div className="trail-top">
        <Scene of={occasionOf("weddings").name} />
        <p>{w.heading}</p>
      </div>
      {rows.map((r) => (
        <p key={r.key} className={`trail-${r.key}`}>
          {r.key === "by" && <small>{w.by!.label}</small>}
          {r.key === "names" ? (
            <span>
              {w.names[0].text} <i>{and.en}</i> {w.names[1].text}
            </span>
          ) : (
            r.card.map((line) => <span key={line}>{line}</span>)
          )}
        </p>
      ))}
    </div>
  </div>
);
