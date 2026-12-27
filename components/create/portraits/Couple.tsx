"use client";

import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Field, FieldId } from "@/content/fields";
import { and } from "@/content/invitation";
import { languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Asked } from "../chapters/Entry";
import { aloneIn, type Draft, familyOf, orderOf, type Person, roleOf, saveDraft, wayOf } from "../draft";
import { figureOf } from "../photos/Faces";
import { cornerIn, GLIDE, useGlide } from "../photos/useGlide";
import { PHONE, useMedia } from "../useMedia";
import { type FrameWork, Portrait } from "./Portrait";
import { widthOf } from "./useWriting";
import { Whom } from "./Whom";
import { Extra, Written } from "./Written";

/** On the empty lines, in the language of the invitation. */
export const hints = { en: "Add name", hi: "नाम लिखें", mr: "नाव लिहा" };
const familyOfPerson = { first: "family1", second: "family2" } as const;

/** Two people, each one a portrait with the name written under it, joined by the red "&". Or one of them, for a haldi that is held separately. */
export function Couple({ template, draft, work, ...asked }: Asked & { template: Template; draft: Draft; work: FrameWork }) {
  const { details, language } = asked;
  const { code } = languageOf(language);
  const way = wayOf(template, draft);
  const order = orderOf(template, draft);
  const one = order.length === 1;
  const field = (id: FieldId) => template.fields.find((f) => f.id === id) as Field;
  const box = useRef<HTMLDivElement>(null);
  const phone = useMedia(PHONE);

  const alone = way === "each" && work.adjusting ? (work.adjusting as Person) : null;
  const narrow = useNarrow(box, order.map((who) => details[who]?.trim() ?? "").join("\n"), phone);
  /** On a phone: one of the two at a time, while the names need the room, or while a photo is adjusted. */
  const single = phone && !one && way === "each" && (narrow || !!alone);
  const [near, setNear] = useState(0);
  const seeFirst = order[0];
  const show = (who: Person, smooth: boolean) => {
    const el = box.current?.querySelector<HTMLElement>(`[data-who="${who}"]`);
    if (el) box.current!.scrollTo({ left: el.offsetLeft - box.current!.offsetLeft, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  };
  useLayoutEffect(() => {
    if (single && alone) show(alone, false);
  }, [single, alone]);
  // The side that invites is the one to be seen
  useLayoutEffect(() => {
    if (box.current!.scrollLeft) box.current!.scrollTo({ left: 0, behavior: "instant" });
  }, [seeFirst]);

  useGlide(box, `${order} ${way}`);
  useJoin(box, single || one ? null : way);

  // The "&" settles once, when the second of the two names has been written
  const both = !!details.first?.trim() && !!details.second?.trim();
  const settled = useRef(both);
  const settle = () => {
    if (settled.current || !both) return;
    settled.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.current
      ?.querySelector(".duo-and i")
      ?.animate([{ transform: "none" }, { transform: "scale(1.13) rotate(-7deg)", offset: 0.32, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }, { transform: "none" }], {
        duration: 640,
        easing: "ease-out",
      });
  };

  const sameRole = roleOf(template, draft, "first") === roleOf(template, draft, "second");
  const nameOf = (who: Person) => details[who]?.trim() || roleOf(template, draft, who).toLowerCase();
  return (
    <>
      {single && !alone && (
        <div className="turns" role="group" aria-label="Whose portrait is shown">
          {order.map((who, i) => (
            <span key={who}>
              {i > 0 && (
                <i lang={code} aria-hidden="true">
                  {and[code]}
                </i>
              )}
              <button type="button" aria-pressed={near === i} onClick={() => show(who, true)}>
                <span>{sameRole ? `${roleOf(template, draft, who)} ${i + 1}` : roleOf(template, draft, who)}</span>
              </button>
            </span>
          ))}
        </div>
      )}
      <div
        ref={box}
        className="duo"
        data-way={way ?? "none"}
        data-one={one ? "" : undefined}
        data-single={single ? "" : undefined}
        data-still={alone ? "" : undefined}
        data-narrow={phone && narrow ? "" : undefined}
        onBlur={(e) => e.target instanceof HTMLTextAreaElement && settle()}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (single) setNear(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {!one && (
          <div className="duo-and" data-glide="and" data-glide-size="">
            <i lang={code} aria-hidden="true">
              {and[code]}
            </i>
          </div>
        )}
        {way === "one" && (
          <div className="duo-both" data-who="pair" data-glide="pair">
            <Portrait seat="pair" form="double" figure="couple" photo={draft.photos.pair} of="the two of you" work={work} />
          </div>
        )}
        {order.map((who) => {
          const role = roleOf(template, draft, who);
          const family = template.fields.find((f) => f.id === familyOfPerson[who]);
          return (
            <div key={who} className="sitter" data-who={who} data-glide={who} data-glide-by=".whom">
              {way === "each" && <Portrait seat={who} form="arch" figure={figureOf(role)} photo={draft.photos[who]} of={nameOf(who)} work={work} />}
              <Whom who={who} role={role} roles={draft.roles} />
              <Written f={field(who)} kind="name" label={`${role}: name`} quiet hint={hints[code]} {...asked} />
              {family && (
                <Extra add={<>Add family{<span className="sr-only"> of {nameOf(who)}</span>}</>} f={family} label={familyOf(template, draft, who)} hint={family.example?.[code] ?? ""} {...asked} />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

/** Whose name comes first: the side that invites, or for both of them, as they like. A haldi for one of them asks whose it is instead. */
export function Inviter({ template, draft }: { template: Template; draft: Draft }) {
  const alone = aloneIn(template, draft);
  const named = (who: Person) => {
    const role = roleOf(template, draft, who);
    return role === roleOf(template, draft, who === "first" ? "second" : "first") ? `${role} ${who === "first" ? 1 : 2}` : role;
  };
  const { legend, name, now, options } = alone
    ? { legend: "The haldi of", name: "alone", now: alone, options: [["first", named("first")] as const, ["second", named("second")] as const, ["both", "Both of us"] as const] }
    : {
        legend: "Invitation from",
        name: "from",
        now: draft.from,
        options: [["first", familyOf(template, draft, "first")] as const, ["second", familyOf(template, draft, "second")] as const, ["both", "Both of us"] as const],
      };
  return (
    <fieldset className="inviter">
      <legend>{legend}</legend>
      <div>
        {options.map(([who, text]) => (
          <label key={who}>
            <input
              type="radio"
              name={name}
              value={who}
              checked={now === who}
              onChange={() => saveDraft(alone ? { alone: who === "both" ? "" : who } : { from: who, turned: who === "both" ? draft.turned : who === "second" })}
            />
            <span>{text}</span>
          </label>
        ))}
      </div>
      <button
        type="button"
        className="text-link swap-two"
        data-away={alone || draft.from !== "both" ? "" : undefined}
        disabled={!!alone || draft.from !== "both"}
        onClick={() => saveDraft({ turned: !draft.turned })}
      >
        Swap order
      </button>
    </fieldset>
  );
}

/** The smallest writing that is still easy to read under a portrait on a phone, and the narrowest portrait. */
const READABLE = 20;
const NARROWEST = 118;

/** Whether two names side by side would be hard to read: more than two lines, or a word that does not fit. Never decided while someone is typing. */
function useNarrow(box: RefObject<HTMLElement | null>, names: string, phone: boolean) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || !phone) return;
    let here = true;
    const look = () => {
      if (!here || (document.activeElement instanceof HTMLTextAreaElement && el.contains(document.activeElement))) return;
      const s = getComputedStyle(el.querySelector(".scribe-in")!);
      const room = (el.clientWidth - 38) / 2;
      const long = names.split("\n").some((name) => {
        const { all, word } = widthOf(name, `${s.fontStyle} ${s.fontWeight} ${READABLE}px ${s.fontFamily}`);
        return word > room - 8 || all > (room - 8) * 1.8;
      });
      setNarrow(long || room < NARROWEST);
    };
    // The field that is left still has the focus while it says so
    const left = () => requestAnimationFrame(look);
    look();
    document.fonts.ready.then(look);
    const watch = new ResizeObserver(look);
    watch.observe(el);
    el.addEventListener("focusout", left);
    return () => {
      here = false;
      watch.disconnect();
      el.removeEventListener("focusout", left);
    };
  }, [box, names, phone]);
  return narrow;
}

/** "Use one photo together": the two arches slide into one double arch. And back: the double arch opens into two. */
function useJoin(box: RefObject<HTMLElement | null>, way: string | null) {
  const last = useRef(way);
  useLayoutEffect(() => {
    const was = last.current;
    last.current = way;
    const el = box.current!;
    if (!was || !way || was === way || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fade = { duration: 180, easing: "ease" };
    if (way === "one") {
      const whole = el.querySelector<SVGElement>(".duo-both .framed");
      if (!whole) return;
      // Half of the room that was between the two
      const apart = Math.max(0, (el.clientWidth - whole.clientWidth) / 4);
      const other = whole.cloneNode(true) as SVGElement;
      other.classList.add("framed-half");
      whole.after(other);
      whole.animate(
        [
          { clipPath: "inset(-2% 50% -2% -2%)", transform: `translateX(${-apart}px)` },
          { clipPath: "inset(-2% 50% -2% -2%)", transform: "none" },
        ],
        GLIDE,
      );
      whole.animate([{ opacity: 0.2 }, { opacity: 1 }], fade);
      other.animate(
        [
          { clipPath: "inset(-2% -2% -2% 50%)", transform: `translateX(${apart}px)` },
          { clipPath: "inset(-2% -2% -2% 50%)", transform: "none" },
        ],
        GLIDE,
      ).onfinish = () => other.remove();
      return () => other.remove();
    }
    const two = [...el.querySelectorAll<HTMLElement>(".sitter > .niche")];
    if (was !== "one" || two.length < 2) return;
    const apart = (cornerIn(two[1], el).left - cornerIn(two[0], el).left - two[0].offsetWidth) / 2;
    two.forEach((frame, i) => {
      frame.animate([{ transform: `translateX(${i ? -apart : apart}px)` }, { transform: "none" }], GLIDE);
      frame.animate([{ opacity: 0.2 }, { opacity: 1 }], fade);
    });
  }, [box, way]);
}
