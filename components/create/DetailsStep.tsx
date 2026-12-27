"use client";

import Link from "next/link";
import { type RefObject, useRef } from "react";
import { Reel } from "@/components/templates/Reel";
import { type Language, languageOf, languages } from "@/content/languages";
import type { Template } from "@/content/templates";
import { Chapter, Tick } from "./chapters/Chapter";
import type { Chapters } from "./chapters/useChapters";
import { type Aim, useUnfold } from "./chapters/useUnfold";
import { type Draft, photosIn, saveDraft } from "./draft";
import type { Cards } from "./events/useEvents";
import { Forgetting } from "./Forgetting";
import { changeFor } from "./steps";
import { PHONE, useMedia } from "./useMedia";

type Props = {
  template: Template;
  draft: Draft;
  language: Language;
  chapters: Chapters;
  cards: Cards;
  /** The chapter that has just been finished. */
  fresh: string | null;
  tried: boolean;
  /** Photos are gone after 24 hours. */
  lost: boolean;
  removed: boolean;
  aim: RefObject<Aim>;
  next: { label: string; go: () => void };
  /** The field that is being filled in and the person it belongs to, for the highlight on the card. */
  onAt: (fields: string[]) => void;
  onRemoved: () => void;
};

/** The invitation, filled in chapter by chapter. One is open at a time, and they can be opened in any order. */
export function DetailsStep({ template, draft, language, chapters, cards, fresh, tried, lost, removed, aim, next, onAt, onRemoved }: Props) {
  const { list, open, turnTo } = chapters;
  const phone = useMedia(PHONE);
  const box = useRef<HTMLDivElement>(null);
  useUnfold(box, open?.id, aim);
  /** Photos that this design has no place for. They are kept, and come back with one that has. */
  const aside = Object.keys(draft.photos).length - photosIn(template, draft).length;
  const choice = template.photos.length > 1;

  return (
    <>
      {/* A phone shows one task at a time. There the chapter has the heading */}
      <h1 className={phone && open ? "sr-only" : "display"} tabIndex={-1}>
        Make it <em>yours</em>
      </h1>
      {phone && open && (
        <ol className="marks" role="list" aria-label="Your details">
          {list.map((c) => (
            <li key={c.id}>
              <button type="button" aria-current={c === open ? "step" : undefined} data-done={c.done ? "" : undefined} data-wrong={tried && c.wrong ? "" : undefined} onClick={() => turnTo(c.id)}>
                <span data-fresh={fresh === c.id ? "" : undefined}>
                  {c.short}
                  {c.done && c !== open && <Tick />}
                </span>
                {c.done && <span className="sr-only">, finished</span>}
              </button>
            </li>
          ))}
        </ol>
      )}
      {(!phone || !open || open.id === "names") && (
        <>
          <div className="design">
            <Reel key={template.slug} template={template} kind="thumb" />
            <p>
              <strong className="display">{template.name}</strong>
              <Link href={changeFor(draft.events.length)} className="text-link">
                Change design
              </Link>
            </p>
          </div>
          <fieldset className="tongues">
            <legend>Written in</legend>
            <div>
              {languages.map((l) => (
                <label key={l.slug}>
                  <input type="radio" name="language" value={l.slug} checked={l.slug === language} disabled={!template.languages.includes(l.slug)} onChange={() => saveDraft({ language: l.slug })} />
                  <span lang={l.code}>{l.own}</span>
                  {l.own !== l.name && <span className="sr-only"> ({l.name})</span>}
                </label>
              ))}
            </div>
            {template.languages.length < languages.length && (
              <p>
                This template is not made in{" "}
                {languages
                  .filter((l) => !template.languages.includes(l.slug))
                  .map((l) => l.name)
                  .join(" or ")}
                .
              </p>
            )}
            {language !== "english" && <p>Names and places appear just as you type them, so write them in {languageOf(language).name} if you like.</p>}
          </fieldset>
        </>
      )}
      {removed && (
        <p role="status" className="told">
          Everything you added has been removed from this device.
        </p>
      )}
      {aside > 0 && !choice && (
        <p className="told">
          {template.photos.length ? "This design shows another photo" : "This design is made without photos"}, so {aside === 1 ? "the one you added is" : "the ones you added are"} set aside.{" "}
          {aside === 1 ? "It comes" : "They come"} back with a design that has room for {aside === 1 ? "it" : "them"}.
        </p>
      )}

      <form
        noValidate
        autoComplete="off"
        onSubmit={(e) => e.preventDefault()}
        onFocus={(e) => {
          const [field, who] = [e.target.closest<HTMLElement>("[data-field]")?.dataset.field, e.target.closest<HTMLElement>("[data-who]")?.dataset.who];
          onAt([field, who].filter((id) => id !== undefined));
        }}
        onBlur={() => onAt([])}
        onKeyDown={(e) => {
          // Enter goes to the next field, and from the last one to the next chapter
          const field = e.target as HTMLElement;
          if (e.key !== "Enter" || e.nativeEvent.isComposing || !field.matches("input.fill, .scribe-in")) return;
          e.preventDefault();
          const fields = [...field.closest(".event-body, .chapter-page")!.querySelectorAll<HTMLElement>(".fill:is(input, select, textarea), .scribe-in")];
          const following = fields[fields.indexOf(field) + 1];
          if (following) following.focus();
          else next.go();
        }}
      >
        <div ref={box} className="chapters" data-one={open ? "" : undefined}>
          {list.map((c) => (
            <Chapter
              key={c.id}
              chapter={c}
              template={template}
              draft={draft}
              details={draft.details}
              language={language}
              tried={tried}
              on={c === open}
              fresh={fresh === c.id}
              lost={lost}
              {...{ cards, aim, next }}
              onOpen={() => turnTo(c.id)}
            />
          ))}
        </div>
      </form>
      <div className="kept">
        <p>Your words stay in this browser tab.{template.photos.length > 0 && " Your photos stay on this device, for up to 24 hours."} Nothing is sent anywhere.</p>
        <Forgetting onRemoved={onRemoved} />
      </div>
    </>
  );
}
