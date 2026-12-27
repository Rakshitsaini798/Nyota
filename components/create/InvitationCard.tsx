import { useRef } from "react";
import { foil } from "@/components/art";
import { hindi, marathi } from "@/components/deva";
import { type Event, eventTypeOf, typeFor } from "@/content/events";
import type { EventFieldId, FieldId } from "@/content/fields";
import { and, eventWithExamples, fixed, withExamples, writeEvent, writeInvitation } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import { type Draft, fieldsOf, lengthOf } from "./draft";
import { Faces, facesOf } from "./photos/Faces";
import { useGlide } from "./photos/useGlide";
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
  /** Only the names, the families and the photos: the first scene when there are several events. */
  opening?: boolean;
};

/** Without photos the names are the picture: a page with the hero's arch around the words, and the small ornament of its card. */
export const Mehrab = () => (
  <svg className="mehrab" viewBox="0 0 270 480" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <path d={`M0 0H270V480H0Z${foil(15, 34, 240, 430, 11)}Z`} fillRule="evenodd" className="mehrab-wall" />
    <path d={`${foil(15, 34, 240, 430, 11)}Z`} stroke="#f6b63a" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M135 70C127 76 127 84 135 92C143 84 143 76 135 70ZM104 81H121M149 81H166" className="mehrab-mark" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Shown while the event of the design has been taken out and no other is chosen yet. */
const none = (t: Template): Event => ({ id: "", type: t.occasion === "all" ? "wedding" : typeFor(t.occasion), name: "", date: "", time: "", venue: "", city: "" });

/** The customer's words, with their photos above them or without: the whole invitation for one event. A sample layout, not the video. */
export function InvitationCard({ template, language, draft, filling = false, lit = [], posing = false, opening = false }: Props) {
  const { code } = languageOf(language);
  const { details } = draft;
  const fields = fieldsOf(template, draft);
  const w = writeInvitation(fields, filling ? withExamples(fields, details, code, lit) : details, code, draft.turned);
  const event = draft.events[0] ?? none(template);
  const e = opening ? null : writeEvent(filling ? eventWithExamples(event, code, lit) : event, code);
  /** Marks a line that is still an example, and the one that is being written. */
  const mark = (id: string, value = "") => ({ "data-faint": filling && !value.trim() ? "" : undefined, "data-lit": lit.includes(id) ? "" : undefined });
  const line = (id: FieldId) => mark(id, details[id]);
  const of = (id: EventFieldId) => mark(id, event[id]);
  const head = e ? fixed[code].of(e.name) : fixed[code].invited;

  const faces = facesOf(template, draft, posing);
  const plain = !faces.length;
  const who = (lit.find((id) => faces.some((f) => f.seat === id)) as Seat | undefined) ?? null;

  const names = w.names.map((n) => n.text);
  const longest = Math.max(1, ...names.map(lengthOf));
  const size = longest > 26 ? "xs" : longest > 17 ? "s" : longest > 11 ? "m" : "l";
  // The longest single word, so that it can be made small enough to stay on one line
  const word = Math.max(1, ...names.flatMap((name) => name.split(/\s+/)).map(lengthOf));
  // Two names that nearly fit beside each other are made a little smaller, so that they do
  const all = lengthOf(names.join(` ${and[code]} `));
  const card = useRef<HTMLDivElement>(null);
  useFit(card, JSON.stringify([w, e, code, faces.length, faces[0]?.form]));
  useGlide(card, String(draft.turned));
  return (
    <div
      ref={card}
      className={`invite tone-${opening ? "all" : (eventTypeOf(event.type)?.occasion ?? "other")} ${code === "mr" ? marathi.variable : hindi.variable}`}
      lang={code}
      data-photos={faces.length || undefined}
      data-form={faces[0]?.form}
      data-plain={plain ? "" : undefined}
      data-opening={opening ? "" : undefined}
    >
      {plain ? (
        <Mehrab />
      ) : (
        <>
          <p className="invite-head">{head}</p>
          <div className="invite-art">
            <Faces faces={faces} lit={who} />
          </div>
        </>
      )}
      <div className="invite-words">
        {plain && <p className="invite-head">{head}</p>}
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
        {e && (
          <>
            <p className="invite-when">
              {e.date && <span {...of("date")}>{e.date}</span>}
              {e.time && <span {...of("time")}>{e.time}</span>}
            </p>
            <p className="invite-where">
              {e.venue && <span {...of("venue")}>{e.venue}</span>}
              {e.city && <span {...of("city")}>{e.city}</span>}
            </p>
          </>
        )}
        {e && w.note && (
          <p className="invite-note">
            <span {...line("note")}>{w.note}</span>
          </p>
        )}
      </div>
    </div>
  );
}
