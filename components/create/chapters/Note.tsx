"use client";

import { languageOf } from "@/content/languages";
import { notes, notesChecked } from "@/content/notes";
import type { Template } from "@/content/templates";
import { saveDetail } from "../draft";
import { type Asked, Entry } from "./Entry";
import type { ChapterNow } from "./useChapters";

export function Note({ chapter, template, ...asked }: Asked & { chapter: ChapterNow; template: Template }) {
  const { code, name } = languageOf(asked.language);
  const field = chapter.fields[0];
  return (
    <>
      <Entry f={field} {...asked} />
      <div className="starts" role="group" aria-label="Lines to start from">
        <p>Or start from one of these, and make it your own.</p>
        <ul role="list" lang={code}>
          {notes[template.occasion][code].map((line) => (
            <li key={line}>
              <button
                type="button"
                className="press"
                aria-pressed={asked.details.note?.trim() === line}
                onClick={(e) => {
                  saveDetail(field.id, line);
                  // Ready to be changed, with the cursor at its end. On a phone that would open the keyboard, so there it waits for a tap
                  if (matchMedia("(pointer: coarse)").matches) return;
                  const box = e.currentTarget.closest(".chapter-page")!.querySelector("textarea")!;
                  requestAnimationFrame(() => {
                    box.focus();
                    box.setSelectionRange(line.length, line.length);
                  });
                }}
              >
                {line}
              </button>
            </li>
          ))}
        </ul>
        {!notesChecked[code] && <p className="draft-tag">Draft {name}. Needs a native reader’s check.</p>}
      </div>
    </>
  );
}
