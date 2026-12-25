"use client";

import Link from "next/link";
import { useState } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { languageNames } from "@/content/languages";
import { occasionOf, occasions, type OccasionSlug } from "@/content/occasions";
import { templateOf, templates, videoOf } from "@/content/templates";

export function TemplateStep({ chosen, missing, choose }: { chosen: string; missing?: boolean; choose?: (slug: string) => void }) {
  const [occasion, setOccasion] = useState<OccasionSlug | "">(templateOf(chosen)?.occasion ?? "");
  const list = templates.filter((t) => !occasion || t.occasion === occasion);
  return (
    <>
      <h2 className="display" tabIndex={-1}>
        Choose a <em>template</em>
      </h2>
      {missing ? (
        <p className="lead" role="alert">
          We could not find the template in that link. Choose one here instead.
        </p>
      ) : (
        <p className="lead">
          To watch the videos first, open <Link href="/templates">all templates</Link>.
        </p>
      )}
      <div className="chips" role="group" aria-label="Occasion">
        <button type="button" className="chip press" aria-pressed={!occasion} onClick={() => setOccasion("")}>
          All
        </button>
        {occasions.map((o) => (
          <button key={o.slug} type="button" className="chip press" aria-pressed={occasion === o.slug} onClick={() => setOccasion(o.slug)}>
            {o.name}
          </button>
        ))}
      </div>
      <ul role="list" className="picks">
        {list.map((t) => (
          <li key={t.slug}>
            <button type="button" className="pick" aria-pressed={t.slug === chosen} onClick={() => choose?.(t.slug)}>
              <span className="pick-video" data-shape={t.shape} aria-hidden="true">
                <VideoSlot video={{ ...videoOf(t), src: "" }} label="" />
              </span>
              <span>
                <strong className="display">{t.name}</strong>
                <span>{occasionOf(t.occasion).name}</span>
                <span>{languageNames(t.languages)}</span>
              </span>
              {t.slug === chosen && <span className="tag">Chosen</span>}
            </button>
          </li>
        ))}
      </ul>
      {list.some((t) => t.placeholder) && <p className="aside">These names are placeholders.</p>}
    </>
  );
}
