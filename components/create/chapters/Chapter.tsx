"use client";

import { and, writeDate, writeTime } from "@/content/invitation";
import { languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { type Draft, photoProblem, photosIn, problemWith } from "../draft";
import { pairsOf, Strip } from "../photos/Pages";
import { Day } from "./Day";
import { type Asked, Entry } from "./Entry";
import { Names } from "./Names";
import { Note } from "./Note";
import { Photos } from "./Photos";
import type { ChapterNow } from "./useChapters";

type Props = Asked & {
  chapter: ChapterNow;
  template: Template;
  draft: Draft;
  on: boolean;
  /** It has just been finished, so its tick is drawn. */
  fresh: boolean;
  lost: boolean;
  next: { label: string; go: () => void };
  onOpen: () => void;
};

export const Tick = () => (
  <svg width="16" height="13" viewBox="0 0 16 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.5 7L5.7 11.2L14.5 1.8" pathLength="1" />
  </svg>
);

/** One chapter: a sheet of paper while it is open, one line with what was entered when it is not. */
export function Chapter({ chapter, template, draft, on, fresh, lost, next, onOpen, ...asked }: Props) {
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
            <p className="chapter-line">{chapter.id === "photos" && template.photos?.min ? "This video is made with your photos." : chapter.line}</p>
            <div className="chapter-body">
              {chapter.id === "names" && <Names {...shared} />}
              {chapter.id === "photos" && <Photos template={template} draft={draft} on={on} tried={asked.tried} lost={lost} skip={next.go} />}
              {chapter.id === "day" && <Day {...shared} />}
              {chapter.id === "place" && (
                <div className="entries">
                  {chapter.fields.map((f) => (
                    <Entry key={f.id} f={f} {...asked} />
                  ))}
                </div>
              )}
              {chapter.id === "note" && <Note {...shared} />}
            </div>
            <button type="button" className="btn chapter-next" onClick={next.go}>
              {next.label}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the folded line says: what was entered, or what is still missing. */
function Said({ chapter, template, draft, details, language, tried }: Asked & Pick<Props, "chapter" | "template" | "draft">) {
  const { code } = languageOf(language);
  const get = (id: string) => (chapter.fields.some((f) => f.id === id) ? (details[id as keyof typeof details] ?? "").trim() : "");
  if (chapter.begun) {
    const wrong = chapter.fields.find((f) => problemWith(f, details[f.id]));
    return (
      <span className="row-said row-missing" data-tried={tried ? "" : undefined}>
        {wrong ? problemWith(wrong, details[wrong.id]) : photoProblem(template, draft)}
      </span>
    );
  }
  if (!chapter.done) return null;
  if (chapter.id === "photos") {
    const pairs = pairsOf(template.photos!.frames, photosIn(template, draft));
    return pairs.length ? (
      <span className="row-said">
        <Strip pairs={pairs} />
        <span className="sr-only">{pairs.length === 1 ? "One photo" : `${pairs.length} photos`}</span>
      </span>
    ) : (
      <span className="row-said row-none">Without photos</span>
    );
  }
  const said = {
    names: [get("first"), get("second")].filter(Boolean).join(` ${and[code]} `) || get("name") || get("title") || get("hosts"),
    day: get("date") && `${writeDate(get("date"), "en")}, ${writeTime(get("time"), "en")}`,
    place: [get("venue"), get("place")].filter(Boolean).join(", "),
    note: get("note"),
  }[chapter.id];
  return (
    <span className={`row-said ${said ? "" : "row-none"}`} lang={said && chapter.id !== "day" ? code : undefined}>
      {said || "Without a note"}
    </span>
  );
}
