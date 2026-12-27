"use client";

import { c, pen } from "@/components/art";
import type { Field } from "@/content/fields";
import type { Details } from "@/content/invitation";
import { problemWith, saveDetail } from "../draft";

/** A small gold seal with a scalloped edge. */
export const Gold = () => {
  const r = 46;
  const at = Array.from({ length: 19 }, (_, i) => [50 + r * 0.93 * Math.cos((i * Math.PI) / 9), 50 + r * 0.93 * Math.sin((i * Math.PI) / 9)].map((n) => Math.round(n * 10) / 10));
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d={`M${at[0].join(" ")}${at
          .slice(1)
          .map((p) => `A8.6 8.6 0 0 1 ${p.join(" ")}`)
          .join("")}Z`}
        fill={c.gold}
        {...pen}
        strokeWidth="1.7"
      />
      <circle cx="50" cy="50" r="37" stroke={c.wine} strokeWidth="1.2" />
    </svg>
  );
};

/** The age, or the years together, written into the seal. While it is empty, it says "Add age", like the frames and the names do. */
export function Stamp({ f, details, tried, before, after, ask }: { f: Field; details: Details; tried: boolean; before?: string; after?: string; ask: string }) {
  const value = details[f.id] ?? "";
  const problem = value.trim() || tried ? problemWith(f, value) : "";
  return (
    <label className="stamp" data-field={f.id} data-problem={problem ? "" : undefined} data-empty={value ? undefined : ""}>
      <Gold />
      <span className="stamp-ask" aria-hidden="true">
        Add
        <br />
        {ask}
      </span>
      {before && <span>{before}</span>}
      <input
        type="text"
        inputMode="numeric"
        name={f.id}
        className="stamp-in"
        maxLength={3}
        value={value}
        enterKeyHint="next"
        aria-label={f.label + (f.optional ? " (optional)" : "")}
        aria-required={!f.optional}
        aria-invalid={!!problem}
        aria-describedby={problem ? "stamp-problem" : undefined}
        onChange={(e) => saveDetail(f.id, e.target.value)}
      />
      {after && <span aria-hidden="true">{after}</span>}
    </label>
  );
}
