"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { story as a } from "./a/story";
import { story as b } from "./b/story";
import { story as c } from "./c/story";
import { tell } from "./scroll";

const stories = { a, b, c };

/** One world, told by scrolling. */
export function Story({ world, children }: { world: keyof typeof stories; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => tell(ref.current!, stories[world]), [world]);
  return (
    <div ref={ref} className={`dp dp-${world}`}>
      {children}
    </div>
  );
}
