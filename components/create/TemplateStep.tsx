"use client";

import { type CSSProperties, type PointerEvent, type ReactNode, useLayoutEffect, useMemo, useRef, useState } from "react";
import { languageNames } from "@/content/languages";
import { occasions, type OccasionSlug } from "@/content/occasions";
import { type Template, templates } from "@/content/templates";
import { arrange, TALL, WIDE } from "./arrange";
import { Reel } from "./Reel";

type Props = {
  chosen: string | undefined;
  /** The address asked for a template that does not exist. */
  missing: boolean;
  choose: (slug: string) => void;
  watch: (slug: string) => void;
};

/** The heading and the occasions to choose from. The page is sent with these already on it, before it knows how wide the gallery is. */
export const TemplateTop = ({ occasion = "", pick, children }: { occasion?: OccasionSlug | ""; pick?: (to: OccasionSlug | "") => void; children?: ReactNode }) => (
  <>
    <h1 className="display" tabIndex={-1}>
      Choose a <em>template</em>
    </h1>
    {children}
    <div className="sorts" role="group" aria-label="Occasion">
      {[{ slug: "" as const, name: "All" }, ...occasions].map((o) => (
        <button
          key={o.slug}
          type="button"
          className="press"
          aria-pressed={occasion === o.slug}
          onClick={(e) => {
            pick?.(o.slug);
            // On phones the filters are a row that scrolls
            e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
          }}
        >
          {o.name}
        </button>
      ))}
    </div>
  </>
);

/** The first step: every template at the same height, with room around it. */
export function TemplateStep({ chosen, missing, choose, watch }: Props) {
  const [occasion, setOccasion] = useState<OccasionSlug | "">("");
  const list = useMemo(() => templates.filter((t) => !occasion || t.occasion === occasion), [occasion]);

  // How many fit beside each other depends on the width of the page
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = box.current!;
    // Without a width the page is only out of sight, so the gallery stays as it is
    const look = () => setWidth((was) => el.clientWidth || was);
    look();
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const { rows, gap, most } = useMemo(() => (width ? arrange(list, width) : { rows: [], gap: 0, most: 0 }), [list, width]);

  return (
    <>
      <TemplateTop occasion={occasion} pick={setOccasion}>
        {missing && (
          <p className="lead" role="alert">
            We could not find the template in that link. Choose one here instead.
          </p>
        )}
      </TemplateTop>
      <div ref={box} className="picks" style={{ "--gap": `${gap}px`, "--most": `${most}px` } as CSSProperties}>
        {rows.map((row) => (
          <ul key={row.map((t) => t.slug).join()} role="list" aria-label="Templates">
            {row.map((t) => (
              <One key={t.slug} template={t} chosen={t.slug === chosen} choose={choose} watch={watch} />
            ))}
          </ul>
        ))}
      </div>
      {list.some((t) => t.placeholder) && <p className="aside">These names are placeholders, and the videos are still to come.</p>}
    </>
  );
}

function One({ template: t, chosen, choose, watch }: { template: Template; chosen: boolean } & Pick<Props, "choose" | "watch">) {
  const [over, setOver] = useState(false);
  const point = (yes: boolean) => (e: PointerEvent) => e.pointerType !== "touch" && setOver(yes);
  return (
    // In a row each one grows by its shape, which gives all of them the same height
    <li className="pick" data-chosen={chosen ? "" : undefined} style={{ "--a": t.shape === "16:9" ? WIDE : TALL } as CSSProperties}>
      <div className="pick-frame" onPointerEnter={point(true)} onPointerLeave={point(false)}>
        <Reel template={t} kind="card" play={over} />
        {/* The whole frame opens the video. Its button is the small play icon in the corner, and opens up on hover */}
        <div className="pick-on">
          <button type="button" className="pick-watch" aria-haspopup="dialog" onClick={() => watch(t.slug)}>
            <span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                <path d="M6 3.6L14.4 9L6 14.4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              Watch
            </span>
            <span className="sr-only"> {t.name}</span>
          </button>
          <button type="button" className="pick-choose press" onClick={() => choose(t.slug)}>
            {chosen ? "Chosen" : "Choose"}
            <span className="sr-only"> {t.name}</span>
          </button>
        </div>
        <span className="pick-tick" aria-hidden="true">
          <svg width="14" height="11" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1.5 6.5L5.5 10.5L13.5 1.5" />
          </svg>
        </span>
      </div>
      <h2 className="display">{t.name}</h2>
      <p>{languageNames(t.languages)}</p>
    </li>
  );
}
