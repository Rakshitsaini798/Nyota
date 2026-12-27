import { useRef } from "react";
import { foil } from "@/components/art";
import { hindi, marathi } from "@/components/deva";
import type { FieldId } from "@/content/fields";
import { and, type Details, seal, withExamples, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import { type Draft, lengthOf } from "./draft";
import { Faces, facesOf } from "./photos/Faces";
import { useGlide } from "./photos/useGlide";
import { Gold } from "./portraits/Stamp";
import { useFit } from "./useFit";

type Props = {
  template: Template;
  language: Language;
  draft: Draft;
  /** What is still missing is shown as a faint example, so the card is never half empty. */
  filling?: boolean;
  /** What the customer is filling in right now: these lines, and the portrait of this person, are softly highlighted. */
  lit?: string[];
  /** Frames that have no photo yet are shown with their figures. */
  posing?: boolean;
};

/** Without photos the names are the picture: a page with the hero's arch around the words, and the small ornament of its card. */
const Mehrab = () => (
  <svg className="mehrab" viewBox="0 0 270 480" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <path d={`M0 0H270V480H0Z${foil(15, 34, 240, 430, 11)}Z`} fillRule="evenodd" className="mehrab-wall" />
    <path d={`${foil(15, 34, 240, 430, 11)}Z`} stroke="#f6b63a" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M135 70C127 76 127 84 135 92C143 84 143 76 135 70ZM104 81H121M149 81H166" className="mehrab-mark" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** The customer's words, with their photos above them or without. A sample layout, not the video. */
export function InvitationCard({ template, language, draft, filling = false, lit = [], posing = false }: Props) {
  const { code } = languageOf(language);
  const { details } = draft;
  const shown: Details = filling ? withExamples(template.fields, details, code, lit) : details;
  const w = writeInvitation(template, shown, code, draft.turned);
  /** Marks a line that is still an example, and the one that is being written. */
  const line = (id: FieldId) => ({ "data-faint": filling && !details[id]?.trim() ? "" : undefined, "data-lit": lit.includes(id) ? "" : undefined });

  const faces = facesOf(template, draft, posing);
  const plain = !faces.length;
  const who = (lit.find((id) => faces.some((f) => f.seat === id)) as Seat | undefined) ?? null;
  // Beside a photo, the age or the years stand in a gold seal. Without one they are a line
  const kind = (["age", "years"] as const).find((id) => template.fields.some((f) => f.id === id));
  const gold = !plain && kind && shown[kind]?.trim() ? seal(kind, shown[kind], code) : null;

  const names = w.names.map((n) => n.text);
  const longest = Math.max(1, ...names.map(lengthOf));
  const size = longest > 26 ? "xs" : longest > 17 ? "s" : longest > 11 ? "m" : "l";
  // The longest single word, so that it can be made small enough to stay on one line
  const word = Math.max(1, ...names.flatMap((name) => name.split(/\s+/)).map(lengthOf));
  // Two names that nearly fit beside each other are made a little smaller, so that they do
  const all = lengthOf(names.join(` ${and[code]} `));
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, code, faces.length, faces[0]?.form]));
  useGlide(card, String(draft.turned));
  return (
    <div
      ref={card}
      className={`invite tone-${template.occasion} ${code === "mr" ? marathi.variable : hindi.variable}`}
      lang={code}
      data-photos={faces.length || undefined}
      data-form={faces[0]?.form}
      data-plain={plain ? "" : undefined}
    >
      {plain ? (
        <Mehrab />
      ) : (
        <>
          <p className="invite-head">{w.heading}</p>
          <div className="invite-art">
            <Faces faces={faces} lit={who}>
              {gold?.number && (
                <span className="faces-seal" data-lit={lit.includes(kind!) ? "" : undefined}>
                  <Gold />
                  {gold.before && <small>{gold.before}</small>}
                  <b {...line(kind!)} data-lit={undefined}>
                    {gold.number}
                  </b>
                  {gold.after && <small>{gold.after}</small>}
                </span>
              )}
            </Faces>
          </div>
        </>
      )}
      <div className="invite-words">
        {plain && <p className="invite-head">{w.heading}</p>}
        <p className="invite-names display" data-size={size} style={{ "--word": word, "--all": names[1] && all <= 20 ? all : 1 } as React.CSSProperties}>
          {names[0] && <span {...line(w.names[0].id)}>{names[0]}</span>}
          {names[1] && (
            <>
              {" "}
              {/* The word between them stays with the second name when there are two lines */}
              <span className="invite-second">
                <i>{and[code]}</i> <span {...line(w.names[1].id)}>{names[1]}</span>
              </span>
            </>
          )}
        </p>
        {w.sub && !gold?.number && (
          <p>
            <span {...line(kind!)}>{w.sub}</span>
          </p>
        )}
        {w.by && (
          <p className="invite-by">
            <small>{w.by.label}</small>
            {w.by.lines.map(({ id, text }) => (
              <span key={id} {...line(id)}>
                {text}
              </span>
            ))}
          </p>
        )}
        <p className="invite-when">
          <span {...line("date")}>{w.date}</span>
          <span {...line("time")}>{w.time}</span>
        </p>
        <p className="invite-where">
          <span {...line("venue")}>{w.venue}</span>
          {w.place && <span {...line("place")}>{w.place}</span>}
        </p>
        {w.note && (
          <p className="invite-note">
            <span {...line("note")}>{w.note}</span>
          </p>
        )}
      </div>
    </div>
  );
}
