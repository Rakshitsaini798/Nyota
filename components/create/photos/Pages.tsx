import type { CSSProperties } from "react";
import type { Frame } from "@/content/photos";
import type { Placed } from "../draft";
import { arrangeAlbum } from "./album";
import { Framed } from "./Framed";

export type Pair = { frame: Frame; photo: Placed };

/** The frames that have a photo, with it. */
export const pairsOf = (frames: Frame[], photos: (Placed | null)[]): Pair[] => frames.flatMap((frame, i) => (photos[i] ? [{ frame, photo: photos[i] }] : []));

export const placeStyle = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }): CSSProperties => ({
  left: `${x * 100}%`,
  top: `${y * 100}%`,
  width: `${w * 100}%`,
  height: `${h * 100}%`,
});

/** The customer's photos together on the invitation, in place of the drawing. `space` is the shape of the room for them. */
export function Pages({ pairs, space }: { pairs: Pair[]; space: number }) {
  const { ratio, places } = arrangeAlbum(
    pairs.map((p) => p.frame),
    space,
  );
  return (
    <div className="pages">
      <div style={{ "--ratio": ratio } as CSSProperties}>
        {pairs.map(({ frame, photo }, i) => (
          <span key={photo.id} style={placeStyle(places[i])}>
            <Framed frame={frame} photo={photo} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** The photos in one small row, for lists. */
export const Strip = ({ pairs }: { pairs: Pair[] }) => (
  <span className="strip">
    {pairs.map(({ frame, photo }) => (
      <Framed key={photo.id} frame={frame} photo={photo} />
    ))}
  </span>
);
