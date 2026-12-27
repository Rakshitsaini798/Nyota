"use client";

import Image from "next/image";
import { eventNamesChecked } from "@/content/events";
import { type Language, languageOf } from "@/content/languages";
import { chosenOf, type Draft } from "../draft";
import { Tick } from "../chapters/Chapter";

/** The four events as small pictures from the folding invitation. One tap chooses, another one takes it out again. */
export function Tiles({ draft, language, onTap }: { draft: Draft; language: Language; onTap: (tile: ReturnType<typeof chosenOf>[number]) => void }) {
  const { code, name } = languageOf(language);
  return (
    <>
      <ul className="tiles" role="list">
        {chosenOf(draft).map((tile) => (
          <li key={tile.type}>
            <button type="button" className={`tile tone-${tile.occasion}`} data-type={tile.type} aria-pressed={!!tile.event} onClick={() => onTap(tile)}>
              <span className="tile-pic">
                <Image src={`/occasion-crops/${tile.occasion}.webp`} alt="" width={520} height={584} sizes="(width < 700px) 44vw, 180px" loading="eager" unoptimized />
              </span>
              <span className="tile-name display">{tile.name.en}</span>
              {code !== "en" && (
                <span className="tile-own" lang={code}>
                  {tile.name[code]}
                </span>
              )}
              <span className="tile-tick">
                <Tick />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!eventNamesChecked[code] && <p className="draft-tag tiles-tag">The {name} names are a draft. They need a native reader’s check.</p>}
    </>
  );
}
