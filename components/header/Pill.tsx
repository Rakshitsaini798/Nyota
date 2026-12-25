import type { Ref } from "react";
import type { Box } from "./useGlide";

/** The rounded shape is two round ends and a middle that stretches between them, so its corners never bend. */
const RADIUS = 22;
export const pill = ([l, t, r]: Box) => [`translate(${l}px, ${t}px)`, `translate(${l + RADIUS}px, ${t}px) scaleX(${Math.max(0, r - l - 2 * RADIUS) / 100})`, `translate(${r - 2 * RADIUS}px, ${t}px)`];

/** The one highlight of the header. It glides behind the options of the menu, and behind the steps on Create. */
export const Pill = ({ ref, on }: { ref: Ref<HTMLSpanElement>; on: boolean }) => (
  <span ref={ref} className="pill" data-on={on ? "" : undefined} aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);
