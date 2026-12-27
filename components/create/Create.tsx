"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { languageOf } from "@/content/languages";
import { useChapters } from "./chapters/useChapters";
import type { Aim } from "./chapters/useUnfold";
import { DetailsStep } from "./DetailsStep";
import { Dock } from "./Dock";
import { draftNow, languageFor, photosIn, problemsIn, problemWith, saveDraft, useDraftRead } from "./draft";
import { GoOn } from "./GoOn";
import { Peek } from "./Peek";
import { useKeeping } from "./photos/useKeeping";
import { PreviewStep } from "./PreviewStep";
import { ReviewStep } from "./ReviewStep";
import { type Next, Stage, type StageProps, type View } from "./Stage";
import { addressOf, choosing, type Go, type Spot, type Step } from "./steps";
import { useKeyboard } from "./useKeyboard";
import { PHONE, useMedia } from "./useMedia";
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
    // "Edit" opens the chapter the field is in
    const chapter = field === "photos" || field === "from" ? "names" : template.fields.find((f) => f.id === field)?.group;
    if (chapter) saveDraft({ open: chapter });
    history.pushState(null, "", addressOf(template.slug, next));
  };

  // An address for a step that cannot be shown yet becomes the address of the one that is
  useEffect(() => {
    if (better) history.replaceState(null, "", better);
  }, [better]);
  useEffect(() => {
    if (!slug || lost) return;
    // Another design may need something the last one did not: then what is missing opens
    const { template: before, open } = draftNow();
    saveDraft({ template: slug, ...(before && before !== slug && open === "none" ? { open: "" } : null) });
  }, [slug, lost]);

  // A new step starts at its top, with the keyboard and screen readers on its heading
  const box = useRef<HTMLElement>(null);
  const screen = lost ? "" : step;
  const shown = useRef(screen);
  useEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    scrollTo({ top: 0, behavior: "instant" });
    const field = jump.current && box.current?.querySelector<HTMLElement>(jump.current === "photos" ? ".niche-open" : `[name="${jump.current}"]:not([type="radio"]:not(:checked))`);
    jump.current = null;
    if (field) {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center", behavior: "instant" });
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
  const [tried, setTried] = useState(false);
  const wrong = step === "details" && tried ? problemsIn(template, draft.details).length : 0;

  const chapters = useChapters(template, draft);
  const { list, open, after } = chapters;
  // The first chapter opens by itself, and stays open when nothing is missing in it any more
  const stay = step === "details" && draft.open !== "none" && draft.open !== open?.id ? open?.id : undefined;
  useEffect(() => {
    if (stay) saveDraft({ open: stay });
  }, [stay]);
  /** The chapter that "Next" has just finished. */
  const [fresh, setFresh] = useState<string | null>(null);
  /** What gets the focus when the next chapter opens. */
  const aim = useRef<Aim>(null);
  /** The field the customer is in, and the person it belongs to. */
  const [at, setAt] = useState<string[]>([]);

  const finish = () => {
    setTried(true);
    const chapter = list.find((c) => c.wrong);
    const field = chapter?.fields.find((f) => problemWith(f, draft.details[f.id]))?.id;
    if (!chapter) {
      saveDraft({ open: "none", seen: list.map((c) => c.id) });
      go("preview");
    } else if (chapter !== open) {
      aim.current = { field };
      chapters.turnTo(chapter.id);
    } else document.querySelector<HTMLElement>(`.chapter-page [name="${field}"]`)?.focus();
  };
  const onward = () => {
    setFresh(open && !open.wrong && !open.done ? open.id : null);
    aim.current = { next: true };
    chapters.turnTo(after?.id ?? null);
  };
  const bare = open?.id === "names" && template.photos.length > 0 && !photosIn(template, draft).length;
  const label = bare ? "Continue without photos" : after ? `Next: ${after.title.join(" ").replace(/^(The|Your|A) /, (w) => w.toLowerCase())}` : "Done";

  /** What is highlighted on the card: the field with the cursor in it, or else what the open chapter is about. */
  const about = open?.fields.filter((f) => !f.optional).map((f) => f.id) ?? [];
  // The names are lit only while one of them is being written, together with that person's portrait
  const lit = step !== "details" || !open ? [] : at.length ? at : open.id === "names" ? [] : about.length ? about : open.fields.map((f) => f.id);
  /** The frames wait for their photos on the card too, until the customer has gone on without them. */
  const posing = step === "details" && open?.id === "names" && (!draft.seen.includes("names") || photosIn(template, draft).length > 0);

  // The card, unless the customer has picked the template's video for this step
  const [picked, setPicked] = useState<{ step: Step; view: View } | null>(null);
  const view: View = picked?.step === step ? picked.view : "card";

  const [peek, setPeek] = useState(false);
  const next: Next =
    step === "details" ? { label: "Continue to preview", go: finish, quiet: !chapters.done && !phone } : step === "preview" ? { label: "Continue to review", go: () => go("review") } : null;
  const stage: StageProps = { template, step, draft, language, view, setView: (v) => setPicked({ step, view: v }), next, wrong, lit, posing };
  // On phones the bar turns the chapters, and goes on after the last one
  const turn: Next = phone && step === "details" && open && after ? { label: "Next", short: "Next", go: onward } : next;

  const [removed, setRemoved] = useState(0);
  const forgotten = () => {
    setTried(false);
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
              {...{ template, draft, language, chapters, fresh, tried, lost, aim }}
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
        name={step === "details" ? "Your card" : template.name}
        note={wrong > 0 ? `${wrong} to check` : step === "details" ? "Tap to preview" : `In ${languageOf(language).name}`}
        onLook={() => setPeek(true)}
        next={turn}
      />
      <Peek {...stage} open={peek} onClose={() => setPeek(false)} />
    </>
  );
}
