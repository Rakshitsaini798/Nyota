"use client";

import { type PointerEvent, useState } from "react";
import { languageNames } from "@/content/languages";
import { occasionOf, occasions, type OccasionSlug } from "@/content/occasions";
import type { Template } from "@/content/templates";
import type { Place } from "./arrange";
import { Reel } from "./Reel";

type Props = {
  places: Place[];
  chosen: string;
  occasion: OccasionSlug | "";
  setOccasion: (occasion: OccasionSlug | "") => void;
  /** The address asked for a template that does not exist. */
  missing: boolean;
  choose: (slug: string) => void;
};

export function TemplateStep({ places, chosen, occasion, setOccasion, missing, choose }: Props) {
  // Only wide ones: two of them share a row as soon as there is room
  const wide = places.every((p) => p.template.shape === "16:9");
  return (
    <>
      <h1 className="display" tabIndex={-1}>
        Choose a <em>template</em>
      </h1>
      {missing && (
        <p className="lead" role="alert">
          We could not find the template in that link. Choose one here instead.
        </p>
      )}
      <div className="sorts" role="group" aria-label="Occasion">
        {[{ slug: "" as const, name: "All" }, ...occasions].map((o) => (
          <button
            key={o.slug}
            type="button"
            className="press"
            aria-pressed={occasion === o.slug}
            onClick={(e) => {
              setOccasion(o.slug);
              // On phones the filters are a row that scrolls
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
            }}
          >
            {o.name}
          </button>
        ))}
      </div>
      <ul role="list" className="picks" data-wide={wide ? "" : undefined} aria-label="Templates">
        {places.map((p) => (
          <li key={p.template.slug} data-parts={p.parts} data-shape={p.template.shape} data-alone={p.alone ? "" : undefined} data-last={p.last ? "" : undefined}>
            <Pick template={p.template} chosen={p.template.slug === chosen} choose={choose} />
          </li>
        ))}
      </ul>
      {places.some((p) => p.template.placeholder) && <p className="aside">These names are placeholders, and the videos are still to come.</p>}
    </>
  );
}

function Pick({ template: t, chosen, choose }: { template: Template; chosen: boolean; choose: (slug: string) => void }) {
  const [over, setOver] = useState(false);
  const point = (yes: boolean) => (e: PointerEvent) => e.pointerType !== "touch" && setOver(yes);
  const occasion = occasionOf(t.occasion);
  return (
    <button type="button" className="pick" aria-pressed={chosen} onClick={() => choose(t.slug)} onPointerEnter={point(true)} onPointerLeave={point(false)}>
      <Reel template={t} kind="card" play={over} />
      <span className="pick-words">
        <strong className="display">{t.name}</strong>
        <span>{languageNames(t.languages)}</span>
        <span className="pick-more">
          {occasion.name}. {occasion.line}
        </span>
      </span>
      <span className="pick-tick" aria-hidden="true">
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1.5 6.5L5.5 10.5L13.5 1.5" />
        </svg>
      </span>
    </button>
  );
}
