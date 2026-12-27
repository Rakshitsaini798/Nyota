"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { moveTo } from "@/components/useOver";
import { languageOf } from "@/content/languages";
import { templateOf } from "@/content/templates";
import { eventBegun } from "@/content/events";
import { bringIn, bringUp } from "./chapters/bringIn";
import { type Chapters, useChapters } from "./chapters/useChapters";
import type { Aim } from "./chapters/useUnfold";
import { DetailsStep } from "./DetailsStep";
import { Dock } from "./Dock";
import { callEvent, languageFor, overBy, photosIn, problemsIn, problemsOf, problemWith, saveDraft, sortEvents, takeDesign, useDraftRead } from "./draft";
import { type Cards, useEvents } from "./events/useEvents";
import { GoOn } from "./GoOn";
import { Peek } from "./Peek";
import { useKeeping } from "./photos/useKeeping";
import { PreviewStep } from "./PreviewStep";
import { ReviewStep } from "./ReviewStep";
import { type Next, Stage, type StageProps, type View } from "./Stage";
import { useScene } from "./story/useScene";
import { addressOf, choosing, type Go, type Spot, type Step } from "./steps";
import { isStory } from "./story/scenes";
import { useKeyboard } from "./useKeyboard";
import { PHONE, TOUCH, useMedia } from "./useMedia";
import { useTurns } from "./useTurns";
import { Wait } from "./Wait";
import { useWhere } from "./where";

export const Create = () => (useDraftRead() ? <Studio /> : <Wait />);

/** The three steps. The bar above them, which shows which one is open, is the header of the website. */
function Studio() {
  const { draft, template, step, lost, missing, better } = useWhere();
  const router = useRouter();
  const slug = template?.slug;
  const gone = useKeeping();

  // A design is chosen on the Templates page. Only someone who has begun an invitation can go on without one in the address
  const away = !template;
  useEffect(() => {
    // Not while another page is being opened
    if (away && location.pathname === "/create") router.replace(missing ? choosing.again : choosing.begin);
  }, [away, missing, router]);

  /** A field to go straight to, after "Edit". */
  const jump = useRef<Spot | null>(null);
  const go: Go = (next, field) => {
    if (!template) return;
    jump.current = field ?? null;
    // "Edit" opens the chapter the field is in, and the card of the event
    if (typeof field === "object") saveDraft({ open: "events", card: field.event });
    else {
      const chapter = field === "photos" || field === "from" ? "names" : template.fields.find((f) => f.id === field)?.group;
      if (chapter) saveDraft({ open: chapter });
    }
    moveTo(addressOf(template.slug, next));
  };

  // An address for a step that cannot be shown yet becomes the address of the one that is
  useEffect(() => {
    if (better) history.replaceState(null, "", better);
  }, [better]);
  useEffect(() => {
    const chosen = templateOf(slug);
    if (chosen && !lost) takeDesign(chosen);
  }, [slug, lost]);

  // A new step starts at its top, with the keyboard and screen readers on its heading
  const box = useRef<HTMLElement>(null);
  const screen = lost ? "" : step;
  const shown = useRef(screen);
  useEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    // Every step after the first one fades in (Wait.tsx)
    document.documentElement.removeAttribute("data-waited");
    scrollTo({ top: 0, behavior: "instant" });
    const spot = jump.current;
    jump.current = null;
    // On a touch screen a field would open the keyboard, so there the name of the event gets the focus
    const what = !spot
      ? ""
      : typeof spot === "object"
        ? `[data-event="${spot.event}"] ${matchMedia(TOUCH).matches ? "h3" : `[name="${spot.field ?? "date"}"]`}`
        : spot === "photos"
          ? ".niche-open"
          : `[name="${spot}"]:not([type="radio"]:not(:checked)), [name="${spot === "from" ? "alone" : spot}"]:checked`;
    const field = what && box.current?.querySelector<HTMLElement>(what);
    if (field) {
      field.focus({ preventScroll: true });
      (field.closest(".event") ?? field).scrollIntoView({ block: typeof spot === "object" ? "start" : "center", behavior: "instant" });
    } else box.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [screen]);

  if (!template) return <div className="studio-body studio-wait" />;
  if (lost)
    return (
      <div className="studio-body" data-step="go-on">
        <GoOn {...{ template, draft, missing }} />
      </div>
    );
  return <Filling {...{ box, template, step, draft, go }} lost={gone} />;
}

/** The step itself, and the large preview beside it. */
function Filling({ box, template, step, draft, go, lost }: Pick<StageProps, "template" | "step" | "draft"> & { box: React.Ref<HTMLElement>; go: Go; lost: boolean }) {
  const language = languageFor(template, draft);
  const phone = useMedia(PHONE);
  useKeyboard();

  /** The customer has pressed "Continue to preview", so every empty field may now be pointed out. */
  const [asked, setAsked] = useState(false);
  /** "Next" was pressed before any event was chosen. The first event chosen answers it, and nothing of it is marked as missing yet. */
  const [noEvent, setNoEvent] = useState(false);
  const tried = asked || (noEvent && !draft.events.length);
  const wrong = step === "details" && tried ? problemsIn(template, draft) : 0;

  /** What gets the focus when the next chapter opens. */
  const aim = useRef<Aim>(null);
  /** The event whose card the customer has been led to. A card that opens under the pictures may still be out of sight on a phone. */
  const [met, setMet] = useState("");
  // On phones the back button turns back through the chapters and the events
  const { turn, leaving } = useTurns(phone, { open: draft.open, card: draft.card }, (card) => {
    aim.current = { next: true };
    setMet(card);
  });

  const { turnTo, ...read } = useChapters(template, draft);
  const chapters: Chapters = { ...read, turnTo: (id) => turn(() => turnTo(id)) };
  const { list, open, after } = chapters;
  // The first chapter opens by itself, and stays open when nothing is missing in it any more
  const stay = step === "details" && draft.open !== "none" && draft.open !== open?.id ? open?.id : undefined;
  useEffect(() => {
    if (stay) saveDraft({ open: stay });
  }, [stay]);
  // And so does the card of an event
  const { turnTo: openCard, ...rest } = useEvents(draft);
  const cards: Cards = {
    ...rest,
    turnTo: (id) => {
      setMet(id ?? "");
      if (id) turn(() => openCard(id));
      else openCard(id);
    },
  };
  const eventsOpen = step === "details" && open?.id === "events";
  const keep = eventsOpen && draft.card !== "none" && draft.card !== cards.open?.id ? cards.open?.id : undefined;
  useEffect(() => {
    if (keep) saveDraft({ card: keep });
  }, [keep]);
  /** The chapter that "Next" has just finished. */
  const [fresh, setFresh] = useState<string | null>(null);
  /** The field the customer is in, and the person it belongs to. */
  const [at, setAt] = useState<string[]>([]);

  const finish = () => {
    setAsked(true);
    sortEvents();
    const chapter = list.find((c) => c.wrong);
    if (!chapter) {
      // "Back" from the preview leads to the chapter that was open
      leaving();
      saveDraft({ open: "none", card: "", seen: list.map((c) => c.id) });
      return go("preview");
    }
    const id = chapter.fields.find((f) => problemWith(f, draft.details[f.id]))?.id;
    let what = `[name="${id}"]`;
    if (chapter.id === "events") {
      const event = draft.events.find((e) => problemsOf(e).length);
      // More events than the design has room for: the designs that fit are shown under the pictures
      const crowded = overBy(template, draft) > 0;
      what = crowded ? ".fits .btn, .tile" : event ? `[data-event="${event.id}"] [name="${problemsOf(event)[0].id}"]` : ".tile";
      if (event && !crowded && cards.open !== event && chapter === open) {
        aim.current = { field: `[name="${problemsOf(event)[0].id}"]` };
        return cards.turnTo(event.id);
      }
      if (chapter !== open) {
        aim.current = { field: what };
        chapters.turnTo(chapter.id);
        return saveDraft({ card: crowded ? "none" : (event?.id ?? "") });
      }
    } else if (chapter !== open) {
      aim.current = { field: what };
      return chapters.turnTo(chapter.id);
    }
    const field = document.querySelector<HTMLElement>(`.chapter[data-open] :is(${what})`);
    field?.focus({ preventScroll: true });
    if (field) bringIn(field.closest(".fits, .entry, .scribe, .tiles") ?? field);
  };
  /** On a phone: the card that has just been chosen comes first, before "Next" leads past it. */
  const first = phone && eventsOpen && cards.open && !eventBegun(cards.open) && met !== cards.open.id ? cards.open : undefined;
  const onward = () => {
    if (first) {
      setMet(first.id);
      return bringUp(first.id);
    }
    if (phone && eventsOpen && !draft.events.length) {
      setNoEvent(true);
      return void requestAnimationFrame(() => bringIn(document.querySelector(".events-room")!));
    }
    aim.current = { next: true };
    // From one event to the next, and after the last one to the next chapter
    if (eventsOpen && cards.after) return cards.turnTo(cards.after.id);
    setFresh(open && !open.wrong && !open.done ? open.id : null);
    chapters.turnTo(after?.id ?? null);
  };
  const bare = open?.id === "names" && template.photos.length > 0 && !photosIn(template, draft).length;
  const label = bare
    ? "Continue without photos"
    : eventsOpen && cards.after
      ? `Next: ${callEvent(cards.after)}`
      : after
        ? `Next: ${after.title.join(" ").replace(/^(The|Your|A) /, (w) => w.toLowerCase())}`
        : "Done";

  /** What is highlighted on the card: the field with the cursor in it, or else what the open chapter is about. */
  const about = eventsOpen ? ["date", "venue"] : (open?.fields.map((f) => f.id) ?? []);
  // The names are lit only while one of them is being written, together with that person's portrait
  const lit = step !== "details" || !open ? [] : at.length ? at : open.id === "names" || (eventsOpen && !cards.open) ? [] : about;
  /** The frames wait for their photos on the card too, until the customer has gone on without them. */
  const posing = step === "details" && open?.id === "names" && (!draft.seen.includes("names") || photosIn(template, draft).length > 0);

  // The card, unless the customer has picked the template's video for this step
  const [picked, setPicked] = useState<{ step: Step; view: View } | null>(null);
  const view: View = picked?.step === step ? picked.view : "card";

  const [scene, setScene] = useScene(step, draft, open?.id, cards.open, at.join(" "));
  const [peek, setPeek] = useState(false);
  const next: Next =
    step === "details" ? { label: "Continue to preview", go: finish, quiet: !chapters.done && !phone } : step === "preview" ? { label: "Continue to review", go: () => go("review") } : null;
  const stage: StageProps = { template, step, draft, language, view, setView: (v) => setPicked({ step, view: v }), next, wrong, lit, posing, scene, setScene };
  // On phones the bar turns the chapters and the events, says which one is next, and goes on after the last one
  const following = step === "details" && open ? (first ? callEvent(first) : eventsOpen && cards.after ? callEvent(cards.after) : after?.short) : undefined;
  const way: Next = phone && following ? { label: `Next: ${following}`, go: onward } : next;

  const [removed, setRemoved] = useState(0);
  const forgotten = () => {
    setAsked(false);
    setNoEvent(false);
    setFresh(null);
    setAt([]);
    setRemoved(removed + 1);
    if (step !== "details") go("details");
    scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <>
      <div className="studio-body" data-step={step}>
        <section key={step} ref={box} className="work">
          {step === "details" && (
            <DetailsStep
              key={removed}
              {...{ template, draft, language, chapters, cards, fresh, tried, lost, aim }}
              removed={removed > 0 && !list.some((c) => c.said)}
              next={{ label, go: onward }}
              onAt={setAt}
              onRemoved={forgotten}
            />
          )}
          {step === "preview" && <PreviewStep template={template} draft={draft} language={language} go={go} />}
          {step === "review" && <ReviewStep template={template} draft={draft} language={language} go={go} onRemoved={forgotten} />}
        </section>
        <aside className="stage" aria-label="Large preview">
          <Stage {...stage} />
        </aside>
      </div>
      <Dock
        template={template}
        step={step}
        name={phone ? "Preview" : step === "details" ? (isStory(template, draft) ? "Your story" : "Your card") : template.name}
        story={isStory(template, draft)}
        note={wrong > 0 ? `${wrong} to check` : phone ? "" : step === "details" ? "Tap to preview" : `In ${languageOf(language).name}`}
        onLook={() => setPeek(true)}
        next={way}
        long={phone && (!!following || step !== "details")}
      />
      <Peek {...stage} open={peek} onClose={() => setPeek(false)} />
    </>
  );
}
