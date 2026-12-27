import { useRef } from "react";
import { hindi, marathi } from "@/components/deva";
import { and, fixed, withExamples, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import { type Draft, fieldsOf } from "../draft";
import { Mehrab } from "../InvitationCard";
import { useFit } from "../useFit";

/** The last scene of the story: the customer's own note, or a line that always fits, and the names once more. */
export function Closing({ template, draft, language, filling = false, lit = [] }: { template: Template; draft: Draft; language: Language; filling?: boolean; lit?: string[] }) {
  const { code } = languageOf(language);
  const fields = fieldsOf(template, draft);
  const w = writeInvitation(fields, filling ? withExamples(fields, draft.details, code) : draft.details, code, draft.turned);
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, code]));
  return (
    <div ref={card} className={`invite invite-close tone-all ${code === "mr" ? marathi.variable : hindi.variable}`} lang={code} data-plain="">
      <Mehrab />
      <div className="invite-words">
        <p className="invite-last">
          <span data-lit={lit.includes("note") ? "" : undefined}>{w.note || fixed[code].closing}</span>
        </p>
        <p className="invite-sign">
          {w.names.map(({ id, text }, i) => (
            <span key={id} data-faint={filling && !draft.details[id]?.trim() ? "" : undefined}>
              {i > 0 && <i>{and[code]} </i>}
              {text}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
