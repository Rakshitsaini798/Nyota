"use client";

import { and } from "@/content/invitation";
import { languageOf } from "@/content/languages";
import { type Draft, saveDraft } from "../draft";
import { type Asked, Entry } from "./Entry";
import type { ChapterNow } from "./useChapters";

const FAMILIES = ["family1", "family2"];

/** The names, as large as on the invitation, with what belongs to them underneath. */
export function Names({ chapter, draft, ...asked }: Asked & { chapter: ChapterNow; draft: Draft }) {
  const { details, language } = asked;
  const stars = chapter.fields.filter((f) => f.star);
  const families = chapter.fields.filter((f) => FAMILIES.includes(f.id));
  const rest = chapter.fields.filter((f) => !f.star && !families.includes(f));
  const shown = draft.families || families.some((f) => details[f.id]?.trim());
  const { code } = languageOf(language);

  const swap = () => {
    const { first, second, family1, family2 } = details;
    saveDraft({ details: { ...details, first: second, second: first, family1: family2, family2: family1 } });
  };
  return (
    <>
      <div className="stars" data-two={stars.length > 1 ? "" : undefined}>
        <Entry f={stars[0]} {...asked} />
        {shown && families[0] && <Entry f={families[0]} {...asked} />}
        {stars[1] && (
          <>
            <div className="stars-and">
              <i lang={code} aria-hidden="true">
                {and[code]}
              </i>
              <button type="button" className="swap press" onClick={swap}>
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1.5 4.2H15.6M12.6 1.2L15.6 4.2L12.6 7.2M16.5 9.8H2.4M5.4 6.8L2.4 9.8L5.4 12.8" />
                </svg>
                Swap<span className="sr-only"> the order of the names</span>
              </button>
            </div>
            <Entry f={stars[1]} {...asked} />
          </>
        )}
        {shown && families[1] && <Entry f={families[1]} {...asked} />}
      </div>
      {families.length > 0 && !shown && (
        <button type="button" className="more press" onClick={() => saveDraft({ families: true })}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M7 1.5V12.5M1.5 7H12.5" />
          </svg>
          Add family names
        </button>
      )}
      {rest.length > 0 && (
        <div className="entries" data-one={rest.length === 1 ? "" : undefined}>
          {rest.map((f) => (
            <Entry key={f.id} f={f} {...asked} />
          ))}
        </div>
      )}
    </>
  );
}
