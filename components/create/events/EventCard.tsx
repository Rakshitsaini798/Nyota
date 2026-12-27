"use client";

import { useState } from "react";
import { type Event, eventBegun, ownNames } from "@/content/events";
import { eventFields } from "@/content/fields";
import { shortDay, writeTime } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { Day } from "../chapters/Day";
import { Entry } from "../chapters/Entry";
import { adviceOn, callEvent, problemsOf, problemWith, saveEvent } from "../draft";
import { Question } from "./Question";

type Props = {
  event: Event;
  events: Event[];
  language: Language;
  tried: boolean;
  on: boolean;
  asking: boolean;
  /** Where "Next" leads. */
  next: { label: string; go: () => void };
  onOpen: () => void;
  /** Folds it, and stays in the list. */
  onFold: () => void;
  onRemove: () => void;
  onKeep: () => void;
};

/** One event on its own card: a line that says it all, or the questions about it. */
export function EventCard({ event, events, language, tried, on, asking, next, onOpen, onFold, onRemove, onKeep }: Props) {
  const name = callEvent(event);
  const wrong = problemsOf(event);
  const begun = eventBegun(event);
  // Of two events that are close together only one says so: the open one, or else the later one
  const advice = adviceOn(event, on ? events : events.slice(0, events.indexOf(event)));
  const { code } = languageOf(language);
  const missing = wrong.length && (begun || tried) ? problemWith(wrong[0], event[wrong[0].id]) : "";
  const years = new Set(events.map((e) => e.date.slice(0, 4)).filter(Boolean));
  // The year is only said when it is needed to tell the days apart
  const year = years.size > 1 ? "-" : event.date.slice(0, 4);
  const said = [shortDay(event.date, year), event.time && writeTime(event.time, "en")].filter(Boolean);
  const venue = event.venue.trim();

  const save = (change: Partial<Event>) => saveEvent(event.id, change);
  /** The nearest event before it that already has a day, or a venue. */
  const near = events.slice(0, events.indexOf(event)).reverse();
  const day = near.find((e) => e.date);
  const place = near.find((e) => e.venue.trim());
  /** What stood there before it was copied. A second tap brings it back. */
  const [own, setOwn] = useState({ date: "", venue: "", city: "" });
  const copy = (same: boolean, from: Pick<Event, "date"> | Pick<Event, "venue" | "city">) => {
    if (!same) setOwn({ date: event.date, venue: event.venue, city: event.city });
    save(same ? ("date" in from ? { date: own.date } : { venue: own.venue, city: own.city }) : from);
  };
  const sameDay = !!day && day.date === event.date;
  const samePlace = !!place && place.venue.trim() === event.venue.trim() && place.city.trim() === event.city.trim();
  const entry = (id: "name" | "venue" | "city") => <Entry key={id} f={eventFields[id]} value={event[id]} onSave={(v) => save({ [id]: v })} {...{ language, tried }} />;

  return (
    <div className="event" data-event={event.id} data-open={on ? "" : undefined} data-glide={event.id} data-glide-by=".event-head">
      <div className="event-head">
        <h3 className="display" tabIndex={-1}>
          {name}
        </h3>
        {!on && !asking && (said.length > 0 || venue || missing) && (
          <p className="event-said">
            {said.map((part, i) => (
              <span key={i}>{part}</span>
            ))}
            {venue && <span className="event-where">{venue}</span>}
            {missing && (
              <span className="event-missing" data-tried={tried ? "" : undefined}>
                {missing}
              </span>
            )}
          </p>
        )}
        {!asking && (
          <div className="event-acts">
            <button type="button" className="text-link" aria-expanded={on} onClick={on ? onFold : onOpen}>
              {on ? "Close" : begun ? "Edit" : "Add"}
              {!on && !begun && <span className="event-more"> details</span>}
              <span className="sr-only"> {begun || on ? name : `for ${name}`}</span>
            </button>
            <button type="button" className="text-link event-out" onClick={onRemove}>
              Remove<span className="sr-only"> {name}</span>
            </button>
          </div>
        )}
      </div>
      {asking && <Question event={event} onYes={onRemove} onNo={onKeep} />}
      {!on && !asking && advice && <p className="advice">{advice}</p>}
      <div className="pleat event-page" inert={!on || asking}>
        <div>
          <div className="event-body">
            {event.type === "other" && (
              <div className="event-name">
                {entry("name")}
                <p className="quick" role="group" aria-label="Names to start from" lang={code}>
                  {ownNames[code].map((own) => (
                    <button key={own} type="button" className="same" aria-pressed={event.name.trim() === own} onClick={() => save({ name: own })}>
                      {own}
                    </button>
                  ))}
                </p>
              </div>
            )}
            <Day event={event} tried={tried}>
              {day && (
                <button type="button" className="same" aria-pressed={sameDay} onClick={() => copy(sameDay, { date: day.date })}>
                  Same day as {callEvent(day)}
                </button>
              )}
              {on && advice && (
                <p role="status" className="advice">
                  {advice}
                </p>
              )}
            </Day>
            <div className="event-place">
              {place && (
                <button type="button" className="same" aria-pressed={samePlace} onClick={() => copy(samePlace, { venue: place.venue, city: place.city })}>
                  Same venue as {callEvent(place)}
                </button>
              )}
              <div className="entries">
                {entry("venue")}
                {entry("city")}
              </div>
            </div>
            <button type="button" className="btn chapter-next" onClick={next.go}>
              {next.label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
