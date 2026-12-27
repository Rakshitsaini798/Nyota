"use client";

import { type ReactNode, useState } from "react";
import { type Template, templateOf } from "@/content/templates";
import { Card } from "./Card";
import { Watch } from "./Watch";

type Props = {
  list: Template[];
  rise?: boolean;
  only?: boolean;
  /** What stands after the last one: in its row if there is a free place, or else in a line of its own. */
  end?: ReactNode;
  /** `end` is only for a free place. */
  spare?: boolean;
};

/**
 * The designs as a spacious wall of phone videos: four in a row on large screens, three on small laptops,
 * two on tablets and phones. One or two of them alone stand beside their words, so they fill the page too.
 */
export function Gallery({ list, rise, only, end, spare }: Props) {
  const [watching, setWatching] = useState<{ slug: string; open: boolean } | null>(null);
  const watched = templateOf(watching?.slug);
  return (
    <>
      <ul role="list" className="gallery" data-count={list.length} data-full={[4, 3, 2].filter((n) => list.length % n === 0).join(" ")}>
        {list.map((t) => (
          <Card key={t.slug} t={t} rise={rise} only={only} watch={() => setWatching({ slug: t.slug, open: true })} />
        ))}
        {end && (
          <li className="gallery-end" data-spare={spare ? "" : undefined}>
            {end}
          </li>
        )}
      </ul>
      {watching && watched && <Watch template={watched} open={watching.open} onClose={() => setWatching({ ...watching, open: false })} />}
    </>
  );
}
