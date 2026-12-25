import Link from "next/link";
import type { ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { languageNames } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, type Template, videoOf } from "@/content/templates";

/**
 * Rows that fill the width: a wide video beside two upright ones, first on the
 * left, then on the right. What is left over goes in rows of its own.
 */
function rowsOf(list: Template[]) {
  const wide = list.filter((t) => t.shape === "16:9");
  const upright = list.filter((t) => t.shape === "9:16");
  const rows: Template[][] = [];
  while (wide.length) {
    const pair = upright.splice(0, 2);
    if (!pair.length) rows.push(wide.splice(0, 2));
    else rows.push(rows.length % 2 ? [...pair, wide.shift()!] : [wide.shift()!, ...pair]);
  }
  while (upright.length) rows.push(upright.splice(0, 5));
  return rows;
}

/** Rise.tsx may already have marked a card when React takes the page over, hence suppressHydrationWarning. */
const Card = ({ t, rise }: { t: Template; rise?: boolean }) => (
  <div role="listitem" className={`card ${t.shape === "16:9" ? "card-wide" : ""}`} data-rise={rise ? "" : undefined} suppressHydrationWarning>
    <div className="card-frame">
      <VideoSlot video={videoOf(t)} label="Template video" />
    </div>
    {/* The link covers the whole card, so the video keeps its own pause button */}
    <h3 className="display">
      <Link href={`/templates/${t.slug}`}>{t.name}</Link>
    </h3>
    <p>{occasionOf(t.occasion).name}</p>
    <p>{languageNames(t.languages)}</p>
    {priceOf(t) && <p className="card-price">{priceOf(t)}</p>}
  </div>
);

/** Every video in a row has the same height, whatever its shape. `end` fills what the last row leaves over. */
export const Gallery = ({ list, rise, end }: { list: Template[]; rise?: boolean; end?: ReactNode }) => {
  const rows = rowsOf(list);
  // On phones upright videos stand in pairs, so with an odd number `end` takes the free place
  const paired = list.filter((t) => t.shape === "9:16").length % 2 === 0;
  return (
    <div role="list" className="gallery" data-paired={paired || undefined}>
      {rows.map((row, i) => (
        <div key={row[0].slug} className="gallery-row">
          {row.map((t) => (
            <Card key={t.slug} t={t} rise={rise} />
          ))}
          {i === rows.length - 1 && end}
        </div>
      ))}
    </div>
  );
};
