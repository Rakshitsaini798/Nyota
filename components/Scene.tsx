import type { Occasion } from "@/content/occasions";
import * as scenes from "./home/occasions/scenes";

/** An occasion's picture from the homepage invitation, in its finished state. It fills its box, and its walls run on past the sides. */
export function Scene({ of }: { of: Occasion["name"] }) {
  const Picture = scenes[of];
  return (
    <span className="scene">
      <svg viewBox="0 0 720 500" fill="none" aria-hidden="true">
        <Picture />
      </svg>
    </span>
  );
}
