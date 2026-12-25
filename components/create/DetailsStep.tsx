"use client";

import { useId, useRef, useState } from "react";
import type { Field, FieldId } from "@/content/fields";
import { type Language, languageOf, languages } from "@/content/languages";
import type { Template } from "@/content/templates";
import { type Draft, lengthOf, problemsIn, problemWith, saveDetail, saveDraft } from "./draft";
import type { Go } from "./steps";

type Props = { id: string; template: Template; draft: Draft; language: Language; tried: boolean; setTried: (tried: boolean) => void; go: Go };

/** The form. The button that sends it stands in the preview, and on phones in the bar at the bottom. */
export function DetailsStep({ id, template, draft, language, tried, setTried, go }: Props) {
  /** Fields the customer has finished with. */
  const [left, setLeft] = useState<FieldId[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const wrong = problemsIn(template, draft.details);
  const groups = [...new Set(template.fields.map((f) => f.group))];

  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Add your <em>details</em>
      </h1>
      <p className="lead">
        For {template.name}.{" "}
        <button type="button" className="text-link" onClick={() => go("template")}>
          Change template
        </button>
      </p>
      <form
        ref={form}
        id={id}
        className="form"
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
          <div>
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
          </div>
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
                  return <Entry key={f.id} f={f} value={value} language={language} problem={tried || (left.includes(f.id) && value.trim()) ? problem : ""} onLeave={() => setLeft([...left, f.id])} />;
                })}
            </div>
          </fieldset>
        ))}
        <p className="aside">Everything you type stays in this browser tab. Nothing is sent.</p>
      </form>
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
        Example: {f.example ? <span lang={code}>{f.example[code]}</span> : f.kind === "date" ? "20 Feb 2027" : "7:00 pm"}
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
