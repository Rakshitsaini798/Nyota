"use client";

import { useId, useRef, useState } from "react";
import type { Field } from "@/content/fields";
import { languageOf } from "@/content/languages";
import type { Asked } from "../chapters/Entry";
import { problemWith, saveDetail } from "../draft";
import { useWriting } from "./useWriting";

type Props = Asked & {
  f: Field;
  /** How large it is written: a name, the one name of a party or a birthday, or a small line. */
  kind: "name" | "title" | "line";
  /** What it asks for. `quiet` when that is already said above it. */
  label: string;
  quiet?: boolean;
  /** Stands on the empty line. */
  hint: string;
  onLeave?: () => void;
  autoFocus?: boolean;
};

/** Words written straight onto the invitation, on a fine line. They shrink a little, then wrap, and are never cut off. */
export function Written({ f, kind, label, quiet, hint, details, language, tried, onLeave, autoFocus }: Props) {
  const id = useId();
  const [left, setLeft] = useState(false);
  const value = details[f.id] ?? "";
  const problem = tried || (left && value.trim()) ? problemWith(f, value) : "";
  const box = useRef<HTMLDivElement>(null);
  useWriting(box, value || hint);
  const { code } = languageOf(language);
  return (
    <div className="scribe" data-field={f.id} data-kind={kind} data-problem={problem ? "" : undefined}>
      <label htmlFor={id} className={quiet ? "sr-only" : undefined}>
        {label}
        {f.optional && <span className="sr-only"> (optional)</span>}
      </label>
      {/* The words once more, unseen: they hold the field open as high as they are */}
      <div ref={box} className="scribe-box" data-words={`${value || hint} `} lang={code}>
        <textarea
          id={id}
          name={f.id}
          className="scribe-in"
          rows={1}
          value={value}
          placeholder={hint}
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="next"
          autoFocus={autoFocus}
          aria-required={!f.optional}
          aria-invalid={!!problem}
          aria-describedby={problem ? `${id}-problem` : undefined}
          onBlur={() => {
            setLeft(true);
            onLeave?.();
          }}
          // A pasted line break is only a space here
          onChange={(e) => saveDetail(f.id, e.target.value.replace(/\s*\n\s*/g, " "))}
        />
      </div>
      {problem && (
        <p id={`${id}-problem`} className="problem">
          {problem}
        </p>
      )}
    </div>
  );
}

/** Something that need not be said: a quiet button, and once it is pressed a small line to write on. */
export function Extra({ add, ...line }: Omit<Props, "kind"> & { /** The words on the button. */ add: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (open || line.details[line.f.id]?.trim()) return <Written key="line" kind="line" {...line} autoFocus={open} onLeave={() => setOpen(false)} />;
  return (
    <button type="button" className="extra press" onClick={() => setOpen(true)}>
      + {add}
    </button>
  );
}
