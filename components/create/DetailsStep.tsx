"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import type { Field, FieldId } from "@/content/fields";
import { type Language, languageOf, languages } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { shapeOf, type Template, videoOf } from "@/content/templates";
import { type Draft, lengthOf, problemsIn, problemWith, saveDetail, saveDraft } from "./draft";
import type { Step } from "./steps";

export function DetailsStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: (step: Step) => void }) {
  /** Fields the customer has finished with, and whether they have pressed the button yet. */
  const [left, setLeft] = useState<FieldId[]>([]);
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const occasion = occasionOf(template.occasion);
  const wrong = problemsIn(template, draft.details);
  const groups = [...new Set(template.fields.map((f) => f.group))];

  return (
    <>
      <h2 className="display" tabIndex={-1}>
        Add your <em>details</em>
      </h2>
      <p className="lead">Type them the way your guests should read them. Everything stays in this browser tab, and nothing is sent.</p>
      <div className="desk">
        <form
          ref={form}
          noValidate
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            setTried(true);
            if (wrong.length) form.current?.querySelector<HTMLElement>(`[name="${wrong[0].id}"]`)?.focus();
            else go("preview");
          }}
        >
          <fieldset>
            <legend className="display">Language</legend>
            <div className="tongues">
              {languages.map((l) => {
                const can = template.languages.includes(l.slug);
                return (
                  <label key={l.slug}>
                    <input type="radio" name="language" value={l.slug} checked={l.slug === language} disabled={!can} onChange={() => saveDraft({ language: l.slug })} />
                    <span>
                      <strong lang={l.code}>{l.own}</strong>
                      {can ? l.own !== l.name && l.name : `${l.name === l.own ? "" : `${l.name}. `}Not in this template`}
                    </span>
                  </label>
                );
              })}
            </div>
            {language !== "english" && <p className="hint">Names and places appear as you type them, so write them in {languageOf(language).name} if you want them read that way.</p>}
          </fieldset>
          {groups.map((group) => (
            <fieldset key={group}>
              <legend className="display">{group}</legend>
              <div className="pairs">
                {template.fields
                  .filter((f) => f.group === group)
                  .map((f) => {
                    const value = draft.details[f.id] ?? "";
                    const problem = problemWith(f, value);
                    return (
                      <Entry key={f.id} f={f} value={value} language={language} problem={tried || (left.includes(f.id) && value.trim()) ? problem : ""} onLeave={() => setLeft([...left, f.id])} />
                    );
                  })}
              </div>
            </fieldset>
          ))}
          <div className="moves">
            <button type="submit" className="btn btn-big">
              See the preview
            </button>
            <button type="button" className="link" onClick={() => go("template")}>
              Back to templates
            </button>
            {tried && wrong.length > 0 && (
              <p role="status" className="problem">
                {wrong.length === 1 ? "One detail needs" : `${wrong.length} details need`} another look above.
              </p>
            )}
          </div>
        </form>
        <aside aria-label="Your template" className="yours">
          <div className="card-frame" data-shape={template.shape}>
            <VideoSlot video={videoOf(template)} label="Template video" />
          </div>
          <div>
            <p className="display">{template.name}</p>
            <p>
              {occasion.one} video, {shapeOf(template).name.toLowerCase()}
            </p>
            <p>
              <Link href={`/templates/${template.slug}`}>See this template</Link>
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function Entry({ f, value, language, problem, onLeave }: { f: Field; value: string; language: Language; problem: string; onLeave: () => void }) {
  const id = useId();
  const code = languageOf(language).code;
  const words = f.kind === "text" || f.kind === "long";
  const length = lengthOf(value.trim());
  const shared = {
    id,
    name: f.id,
    value,
    "aria-required": !f.optional,
    "aria-invalid": !!problem,
    "aria-describedby": [`${id}-hint`, words && `${id}-limit`, problem && `${id}-problem`].filter(Boolean).join(" "),
    onBlur: onLeave,
  };
  return (
    <div className="entry" data-kind={f.kind} data-problem={problem ? "" : undefined}>
      <label htmlFor={id}>
        {f.label}
        {f.optional && <span> (optional)</span>}
      </label>
      {words && (
        <p id={`${id}-limit`} className="limit">
          {length} of {f.max}
          <span className="sr-only"> letters used</span>
        </p>
      )}
      <p id={`${id}-hint`} className="hint">
        Example: {f.example ? <span lang={code}>{f.example[code]}</span> : f.kind === "date" ? "20 February 2027" : "7:00 pm"}
      </p>
      {f.kind === "long" ? (
        <textarea {...shared} rows={2} onChange={(e) => saveDetail(f.id, e.target.value)} />
      ) : (
        <input {...shared} type={words || f.kind === "number" ? "text" : f.kind} inputMode={f.kind === "number" ? "numeric" : undefined} onChange={(e) => saveDetail(f.id, e.target.value)} />
      )}
      {problem && (
        <p id={`${id}-problem`} className="problem">
          {problem}
        </p>
      )}
    </div>
  );
}
