"use client";

import { useLayoutEffect } from "react";
import { addressOf, type Step, steps } from "../create/steps";
import { useWhere } from "../create/where";
import { moveTo } from "../useOver";
import { Pill, pill } from "./Pill";
import { useGlide } from "./useGlide";

/** The step that is open, how far the customer may go, and the template. */
export type StepsState = { step: Step; reach: number; template?: string };

/** On the Create page: passes on what the address and the saved details say. */
export function StepsHere({ tell }: { tell: (state: StepsState) => void }) {
  const { step, reach, template } = useWhere();
  const slug = template?.slug;
  useLayoutEffect(() => tell({ step, reach, template: slug }), [tell, step, reach, slug]);
  return null;
}

/** The three steps of the Create page, in the place of the menu and with the same highlight. */
export function CreateSteps({ step, reach, template, on }: StepsState & { on: boolean }) {
  const { box, shape } = useGlide(on ? step : null, pill);
  const now = steps.findIndex((s) => s.slug === step);
  return (
    <nav aria-label="Steps" className="steps" data-on={on ? "" : undefined}>
      <div ref={box}>
        <Pill ref={shape} on={on} />
        <ol role="list">
          {steps.map((s, i) => {
            const inside = (
              <>
                <b aria-hidden="true">
                  {i < now ? (
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1.2 4.8L4.1 7.6L9.8 1.3" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </b>
                <span>{s.name}</span>
              </>
            );
            return (
              <li key={s.slug} data-option={s.slug} data-state={i < now ? "done" : i === now ? "now" : undefined}>
                {template && i !== now && i <= reach ? (
                  <button type="button" onClick={() => moveTo(addressOf(template, s.slug))}>
                    {inside}
                  </button>
                ) : (
                  <div aria-current={i === now ? "step" : undefined}>{inside}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
