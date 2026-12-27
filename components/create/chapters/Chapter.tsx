"use client";

import type { RefObject } from "react";
import type { ChapterId } from "@/content/chapters";
import type { Field } from "@/content/fields";
import { and, shortDay, writeTime } from "@/content/invitation";
import { languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { aloneIn, callEvent, type Draft, orderOf, overBy, photosIn, problemsOf, problemWith, roleOf } from "../draft";
import { Events } from "../events/Events";
import type { Cards } from "../events/useEvents";
import { Strip } from "../photos/Faces";
import { Portraits } from "../portraits/Portraits";
import type { Asked } from "./Entry";
import { Note } from "./Note";
import type { ChapterNow } from "./useChapters";
import type { Aim } from "./useUnfold";

type Props = Asked & {
  chapter: ChapterNow;
  template: Template;
  draft: Draft;
  on: boolean;
  /** It has just been finished, so its tick is drawn. */
  fresh: boolean;
  lost: boolean;
  cards: Cards;
  aim: RefObject<Aim>;
  next: { label: string; go: () => void };
  onOpen: () => void;
};

export const Tick = () => (
  <svg width="16" height="13" viewBox="0 0 16 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.5 7L5.7 11.2L14.5 1.8" pathLength="1" />
  </svg>
);

/** One chapter: a sheet of paper while it is open, one line with what was entered when it is not. */
export function Chapter({ chapter, template, draft, on, fresh, lost, cards, aim, next, onOpen, ...asked }: Props) {
  const title = (
    <>
      {chapter.title[0]} <em>{chapter.title[1]}</em>
    </>
  );
  const shared = { chapter, template, draft, ...asked };
  return (
    <section className="chapter" data-chapter={chapter.id} data-open={on ? "" : undefined} data-done={chapter.done ? "" : undefined} aria-label={chapter.title.join(" ")}>
      <div className="pleat pleat-row" inert={on}>
        <div>
          <h2>
            <button type="button" className="row" aria-expanded={on} onClick={onOpen}>
              <span className="row-tick" data-fresh={fresh ? "" : undefined}>
                {chapter.done && (
                  <>
                    <Tick />
                    <span className="sr-only">Finished: </span>
                  </>
                )}
              </span>
              <span className="row-title display">{title}</span>
              <Said {...shared} />
              {(chapter.done || chapter.begun) && <span className="row-edit">Edit</span>}
            </button>
          </h2>
        </div>
      </div>
      <div className="pleat pleat-page" inert={!on}>
        <div>
          <div className="chapter-page">
            <h2 className="display" tabIndex={-1}>
              {title}
            </h2>
            <p className="chapter-line">
              {chapter.line}
              {chapter.id === "names" &&
                template.photos.length > 0 &&
                (template.photos[0] === "each" && !aloneIn(template, draft) ? " Photos\u00a0are\u00a0optional." : " A\u00a0photo\u00a0is\u00a0optional.")}
            </p>
            <div className="chapter-body">
              {chapter.id === "names" && <Portraits {...asked} template={template} draft={draft} on={on} lost={lost} skip={next.go} />}
              {chapter.id === "events" && <Events template={template} draft={draft} language={asked.language} tried={asked.tried} shown={on} {...{ cards, aim, next }} />}
              {chapter.id === "note" && <Note {...shared} />}
            </div>
            {/* The events have it on their cards */}
            {chapter.id !== "events" && (
              <button type="button" className="btn chapter-next" onClick={next.go}>
                {next.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const lower = (ask: string) => ask.replace(/^Please/, "please");

/** What is still missing in a chapter, in one line, and whose it is. */
function missingIn(template: Template, draft: Draft, id: ChapterId, field?: Field) {
  if (id !== "events") {
    const said = field ? problemWith(field, draft.details[field.id]) : "";
    return field?.id === "first" || field?.id === "second" ? `${roleOf(template, draft, field.id)}: ${lower(said)}` : said;
  }
  if (!draft.events.length) return "Please choose at least one event.";
  if (overBy(template, draft)) return "There are more events than this design can show.";
  const event = draft.events.find((e) => problemsOf(e).length);
  const wrong = event && problemsOf(event)[0];
  return wrong ? `${callEvent(event)}: ${lower(problemWith(wrong, event[wrong.id]))}` : "";
}

/** What the folded line says: what was entered, or what is still missing. */
function Said({ chapter, template, draft, details, language, tried }: Asked & Pick<Props, "chapter" | "template" | "draft">) {
  const { code } = languageOf(language);
  const get = (id: "first" | "second" | "note") => (chapter.fields.some((f) => f.id === id) ? (details[id] ?? "").trim() : "");
  if (chapter.begun) {
    const wrong = chapter.fields.find((f) => problemWith(f, details[f.id]));
    return (
      <span className="row-said row-missing" data-tried={tried ? "" : undefined}>
        {missingIn(template, draft, chapter.id, wrong)}
      </span>
    );
  }
  if (!chapter.done) return null;
  const photos = chapter.id === "names" ? photosIn(template, draft).length : 0;
  const [event, ...others] = draft.events;
  const said = {
    names: () => orderOf(template, draft).map(get).filter(Boolean).join(` ${and[code]} `),
    // One event with its day and place, or the names of all of them
    events: () =>
      others.length
        ? draft.events
            .map(callEvent)
            .join(", ")
            .replace(/, ([^,]*)$/, " and $1")
        : [callEvent(event), shortDay(event.date, event.date.slice(0, 4)), event.time && writeTime(event.time, "en"), event.venue.trim()].filter(Boolean).join(" · "),
    note: () => get("note"),
  }[chapter.id]();
  return (
    <span className={`row-said ${said ? "" : "row-none"}`} lang={said && chapter.id !== "events" ? code : undefined}>
      {photos > 0 && (
        <>
          <Strip template={template} draft={draft} />
          <span className="sr-only">{photos === 1 ? "One photo. " : "Two photos. "}</span>
        </>
      )}
      <span>{said || "Without a note"}</span>
    </span>
  );
}
