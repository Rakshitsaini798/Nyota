"use client";

import { type ReactNode, useId, useState } from "react";
import type { Field, FieldId } from "@/content/fields";
import type { Details } from "@/content/invitation";
import { type Language, languageOf } from "@/content/languages";
import { lengthOf, problemWith, saveDetail } from "../draft";

/** What every question needs to know. `tried` is on once the customer has pressed "Continue", so empty fields may be pointed out. */
export type Asked = { details: Details; language: Language; tried: boolean };

/** A label, the field, and what is wrong with it. The highlight on the invitation finds the field by `data-field`. */
export function Around({ f, id, problem, count, children }: { f: Field; id: string; problem: string; count?: string; children: ReactNode }) {
  return (
    <div className="entry" data-field={f.id} data-kind={f.kind} data-star={f.star ? "" : undefined} data-problem={problem ? "" : undefined}>
      <label htmlFor={id}>
        {f.label}
        {f.full && <span className="sr-only">. {f.full}</span>}
        {f.optional && <span> (optional)</span>}
      </label>
      {children}
      {(problem || count) && (
        <div className="entry-under">
          {problem && (
            <p id={`${id}-problem`} className="problem">
              {problem}
            </p>
          )}
          {count && (
            <p className="count">
              {count}
              <span className="sr-only"> letters used</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** A question that is answered in words, or with a number. */
export function Entry({ f, details, language, tried }: Asked & { f: Field }) {
  const id = useId();
  /** The customer has been here, so a mistake may be pointed out. An empty field only after "Continue". */
  const [left, setLeft] = useState(false);
  const value = details[f.id] ?? "";
  const wrong = problemWith(f, value);
  const problem = tried || (left && value.trim()) ? wrong : "";
  const { code } = languageOf(language);
  const length = lengthOf(value);
  const shared = {
    id,
    name: f.id as FieldId,
    value,
    lang: code,
    placeholder: f.example?.[code],
    "aria-required": !f.optional,
    "aria-invalid": !!problem,
    "aria-describedby": problem ? `${id}-problem` : undefined,
    onBlur: () => setLeft(true),
    onChange: (e: { target: { value: string } }) => saveDetail(f.id, e.target.value),
  };
  return (
    <Around f={f} id={id} problem={problem} count={f.kind === "long" ? `${lengthOf(value.trim())} of ${f.max}` : undefined}>
      {f.kind === "long" ? (
        <textarea {...shared} rows={2} className="fill" />
      ) : (
        <input
          {...shared}
          type="text"
          className="fill"
          // A long name is written smaller, so that all of it can be seen
          data-long={f.star ? (length > 24 ? "2" : length > 14 ? "1" : undefined) : undefined}
          inputMode={f.kind === "number" ? "numeric" : undefined}
          autoCapitalize={f.kind === "text" ? "words" : undefined}
          spellCheck={false}
          enterKeyHint="next"
        />
      )}
    </Around>
  );
}
