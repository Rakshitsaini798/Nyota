"use client";

import { useEffect, useRef } from "react";
import { Reel } from "@/components/templates/Reel";
import { roomOf, type Template, templates } from "@/content/templates";
import { bringIn } from "../chapters/bringIn";
import { addressOf } from "../steps";

const inWords = ["no events", "one event", "two events", "three events", "four events", "five events", "six events"];
const said = (n: number) => inWords[n] ?? `${n} events`;
const most = Math.max(...templates.map((t) => t.events));

/** More events than the design can show: why, and the designs that have room for them. Everything that was entered stays. */
export function Fits({ template, count }: { template: Template; count: number }) {
  const fits = templates.filter((t) => t.events >= count).sort((a, b) => +(b.style === template.style) - +(a.style === template.style));
  const box = useRef<HTMLElement>(null);
  // It appears because of something the customer has just done, so it must be seen
  useEffect(() => bringIn(box.current!), []);
  return (
    <section ref={box} className="fits" role="status" aria-label="Designs with room for all of your events">
      <p>
        {fits.length ? (
          <>
            <strong>
              {template.name} has room for {said(template.events)}.
            </strong>{" "}
            You have chosen {said(count)}. {fits.length > 1 ? "These designs show" : "This design shows"} them all in one video, and everything you have added stays.
          </>
        ) : (
          <>
            <strong>That is one more than fits.</strong> A video can show up to {said(most)} for now. Please take {count - most === 1 ? "one" : said(count - most).replace(/ events?$/, "")} out to go
            on. Until then everything stays as it is.
          </>
        )}
      </p>
      {fits.length > 0 && (
        <ul role="list">
          {fits.slice(0, 3).map((t) => (
            <li key={t.slug}>
              <Reel template={t} kind="thumb" />
              <span>
                <strong className="display">{t.name}</strong>
                <small>{roomOf(t)}</small>
              </span>
              {/* The address says which design it is, and everything else is kept by itself (takeDesign in draft.ts) */}
              <button type="button" className="btn btn-line" onClick={() => history.pushState(null, "", addressOf(t.slug))}>
                Use this<span className="sr-only"> design, {t.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
