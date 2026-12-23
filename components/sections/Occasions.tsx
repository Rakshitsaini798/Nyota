"use client";

import { useOccasionFilter } from "@/components/OccasionFilter";
import { occasions } from "@/content/videos";

export function Occasions() {
  const [, setFilter] = useOccasionFilter();
  return (
    <section className="wrap py-20 sm:py-28">
      <h2 className="display text-[22px] sm:text-[26px]">What are you celebrating?</h2>
      {/* Each name carries the circle before it; circles that land at the start of a line are clipped */}
      <ul className="occasions mt-5 flex flex-col sm:mt-7 sm:flex-row sm:flex-wrap">
        {occasions.map((o) => (
          <li key={o}>
            <a href="#templates" className="occasion display" onClick={() => setFilter(o)}>
              {o}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
