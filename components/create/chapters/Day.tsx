"use client";

import { type ReactNode, useId, useState } from "react";
import { type Event, eventTypeOf } from "@/content/events";
import { eventFields, type Field } from "@/content/fields";
import { writeDate, writeTime } from "@/content/invitation";
import { problemWith, saveEvent, today } from "../draft";
import { TOUCH, useMedia } from "../useMedia";
import { Calendar } from "./Calendar";
import { readDay } from "./days";
import { Around } from "./Entry";

/** The day and the time of an event. With a mouse there is a calendar, with a finger the device's own pickers. `children` stands under the chosen day. */
export function Day({ event, tried, children }: { event: Event; tried: boolean; children?: ReactNode }) {
  const touch = useMedia(TOUCH);
  const { date, time } = eventFields;
  const [day, clock] = [event.date, event.time];
  const save = (change: Partial<Event>) => saveEvent(event.id, change);
  return (
    <div className="day" data-touch={touch ? "" : undefined}>
      {!touch && <Calendar value={day} today={today()} onPick={(iso) => save({ date: iso })} />}
      <div className="day-side">
        <div>
          <Chosen day={day} clock={clock} />
          {children}
        </div>
        {touch ? (
          <div className="day-own">
            <Own f={date} value={day} shown={day && shortDate(day)} empty="Pick a day" tried={tried} onSave={(v) => save({ date: v })} />
            <Own f={time} value={clock} shown={clock && writeTime(clock, "en")} empty="Pick a time" tried={tried} onSave={(v) => save({ time: v })} />
          </div>
        ) : (
          <>
            <Typed f={date} value={day} tried={tried} onSave={(v) => save({ date: v })} />
            <Clock f={time} value={clock} about={eventTypeOf(event.type)?.usual} onSave={(v) => save({ time: v })} />
          </>
        )}
      </div>
    </div>
  );
}

type Answer = { f: Field<string>; value: string; onSave: (value: string) => void };

/** The large line above says it in full. */
const shortDate = (iso: string) => {
  const [, day, month, year] = writeDate(iso, "en").split(" ");
  return `${day} ${month.slice(0, 3)} ${year}`;
};

/** The chosen day, written the way an invitation does. */
function Chosen({ day, clock }: { day: string; clock: string }) {
  const [weekday, rest = ""] = day ? writeDate(day, "en").split(", ") : [];
  return (
    <p className="chosen display" aria-live="polite" data-empty={rest ? undefined : ""}>
      {rest ? (
        <>
          <em>{weekday},</em> <strong>{rest}</strong> {clock && <span>{writeTime(clock, "en")}</span>}
        </>
      ) : (
        <strong>Which day is it?</strong>
      )}
    </p>
  );
}

/** The day as text. What can be read as a day is taken over at once. */
function Typed({ f, value, tried, onSave }: Answer & { tried: boolean }) {
  const id = useId();
  /** What is being typed, or null when the field simply shows the chosen day. */
  const [text, setText] = useState<string | null>(null);
  const [left, setLeft] = useState(false);
  const [known, setKnown] = useState(value);
  // Another day was chosen in the calendar
  if (known !== value) {
    setKnown(value);
    if (value && text !== null && readDay(text, today()) !== value) setText(null);
  }
  const unread = left && !!text?.trim() && !value;
  const problem = unread ? "We could not read this as a day. Please write it like 20 Feb 2027." : tried || (value && text === null) ? problemWith(f, value) : "";
  return (
    <Around f={f} id={id} problem={problem}>
      <input
        id={id}
        name={f.id}
        type="text"
        className="fill"
        value={text ?? (value && writeDate(value, "en").replace(/^\w+, /, ""))}
        placeholder="20 Feb 2027"
        aria-required
        aria-invalid={!!problem}
        aria-describedby={problem ? `${id}-problem` : undefined}
        enterKeyHint="next"
        onChange={(e) => {
          setText(e.target.value);
          setLeft(false);
          onSave(readDay(e.target.value, today()));
        }}
        onBlur={() => {
          setLeft(true);
          if (value) setText(null);
        }}
      />
    </Around>
  );
}

const hours = Array.from({ length: 12 }, (_, i) => i + 1);
const two = (n: number) => String(n).padStart(2, "0");
const fives = Array.from({ length: 12 }, (_, i) => i * 5);
const others = Array.from({ length: 60 }, (_, i) => i).filter((n) => n % 5);

/** Hour, minute, am or pm. The hour decides: without one there is no time, and `about` when it usually begins is only the example. */
function Clock({ f, value, about = "19:00", onSave }: Answer & { about?: string }) {
  const id = useId();
  const [h, m] = value ? value.split(":").map(Number) : [];
  const [minute, setMinute] = useState(m ?? 0);
  const [late, setLate] = useState((h ?? +about.slice(0, 2)) >= 12);
  const save = (hour: number | undefined, min: number, pm: boolean) => {
    setMinute(min);
    setLate(pm);
    if (hour !== undefined) onSave(hour ? `${two((hour % 12) + (pm ? 12 : 0))}:${two(min)}` : "");
  };
  const hour = h === undefined ? undefined : h % 12 || 12;
  return (
    <Around f={f} id={id} problem="">
      <div className="clock">
        <select id={id} name={f.id} className="fill" value={hour ?? ""} data-empty={hour ? undefined : ""} aria-label={`${f.label}: hour`} onChange={(e) => save(+e.target.value, minute, late)}>
          <option value="">{hour ? "None" : +about.slice(0, 2) % 12 || 12}</option>
          {hours.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <span aria-hidden="true">:</span>
        <select className="fill" value={minute} data-empty={hour ? undefined : ""} aria-label="Minute" onChange={(e) => save(hour, +e.target.value, late)}>
          <optgroup label="Every five minutes">
            {fives.map((n) => (
              <option key={n} value={n}>
                {two(n)}
              </option>
            ))}
          </optgroup>
          <optgroup label="An exact minute">
            {others.map((n) => (
              <option key={n} value={n}>
                {two(n)}
              </option>
            ))}
          </optgroup>
        </select>
        <div className="halves" role="group" aria-label="Before or after noon">
          {[false, true].map((pm) => (
            <button key={String(pm)} type="button" aria-pressed={late === pm} onClick={() => save(hour, minute, pm)}>
              {pm ? "pm" : "am"}
            </button>
          ))}
        </div>
      </div>
    </Around>
  );
}

/** The device's own picker, under a field that looks like the others. */
function Own({ f, value, shown, empty, tried, onSave }: Answer & { shown: ReactNode; empty: string; tried: boolean }) {
  const id = useId();
  const problem = tried || value ? problemWith(f, value) : "";
  return (
    <Around f={f} id={id} problem={problem}>
      <span className="fill own-picker" data-empty={shown ? undefined : ""}>
        {shown || empty}
        <input
          id={id}
          name={f.id}
          type={f.kind}
          value={value}
          aria-required={!f.optional}
          aria-invalid={!!problem}
          aria-describedby={problem ? `${id}-problem` : undefined}
          onChange={(e) => onSave(e.target.value.slice(0, f.kind === "time" ? 5 : 10))}
          onClick={(e) => {
            // Some browsers only open it from its small icon
            try {
              e.currentTarget.showPicker();
            } catch {}
          }}
        />
      </span>
    </Around>
  );
}
