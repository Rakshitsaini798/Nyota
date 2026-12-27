import type { ReactNode } from "react";
import { Scene } from "@/components/Scene";
import type { Event } from "@/content/events";
import { type EventFieldId, eventFields, type FieldId, usual } from "@/content/fields";
import { and, eventWithExamples, fixed, withExamples, writeEvent, writeInvitation } from "@/content/invitation";
import { occasionOf } from "@/content/occasions";

const empty: Event = { id: "", type: "wedding", name: "", date: "", time: "", venue: "", city: "" };
// The same examples and the same words as in Create, so this never promises more than Create does
const typed = withExamples(usual, {}, "en", ["family1", "family2"]);
const event = eventWithExamples(empty, "en", ["time", "city"]);
const w = writeInvitation(usual, typed, "en");
const e = writeEvent(event, "en");
const label = (id: FieldId | EventFieldId) => (id in eventFields ? eventFields[id as EventFieldId] : usual.find((f) => f.id === id)!).label;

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
      ["date", e.date.replace(/^\w+, /, "")],
      ["time", e.time],
    ] as const,
    card: [e.date, e.time],
  },
  {
    key: "where",
    form: [
      ["venue", event.venue],
      ["city", event.city],
    ] as const,
    card: [e.venue, e.city],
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
        <p>{fixed.en.of(e.name)}</p>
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
