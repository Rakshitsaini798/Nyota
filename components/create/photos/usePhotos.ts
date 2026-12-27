import { useRef, useState } from "react";
import type { Template } from "@/content/templates";
import { countPhotos, draftNow, type Placed, photosIn, saveDraft } from "../draft";
import { readPhoto, Refused } from "./read";
import { forgetPhotos, keepPhoto, roundNow } from "./store";

/** Adding, replacing, moving and removing the customer's photos. `said` is what the customer should know about the last ones. */
export function usePhotos(template: Template) {
  const [opening, setOpening] = useState<number[]>([]);
  const [said, setSaid] = useState<string[]>([]);
  /** Frames that a photo is on its way to. */
  const busy = useRef(new Set<number>());

  const now = () => photosIn(template, draftNow());
  const put = (list: (Placed | null)[]) => saveDraft({ photos: list });
  const change = (i: number, placed: Placed | null) => put(now().map((p, n) => (n === i ? placed : p)));

  /** The first photo goes to the frame that was tapped, and the others to the ones that are free. */
  async function add(files: File[], at?: number) {
    if (!files.length) return;
    const free = now().flatMap((p, i) => (p || busy.current.has(i) || i === at ? [] : [i]));
    const places = (at === undefined ? free : [at, ...free]).slice(0, files.length);
    const room = now().length;
    setSaid([]);
    for (const i of places) busy.current.add(i);
    setOpening([...busy.current]);
    const round = roundNow();
    /** The next frame to fill. A file that cannot be used leaves its frame to the one after it. */
    let n = 0;
    let left = 0;
    // One after the other: large photos opened together could be too much for a phone
    for (const file of files) {
      const i = places[n];
      if (i === undefined) {
        left++;
        continue;
      }
      try {
        const { bytes, w, h } = await readPhoto(file);
        if (round !== roundNow()) break;
        const { id, kept } = await keepPhoto(bytes);
        const old = now()[i];
        // Faces are more often above the middle than below it
        change(i, { id, w, h, x: 0.5, y: 0.4, zoom: 1 });
        if (old) forgetPhotos([old.id]);
        n++;
        busy.current.delete(i);
        setOpening([...busy.current]);
        if (!kept) setSaid((s) => [...s.filter((t) => !t.startsWith("This browser")), "This browser does not let us keep photos, so they will be gone after a refresh."]);
      } catch (e) {
        setSaid((s) => [...s, e instanceof Refused ? e.message : "This photo could not be opened. Please try a JPG."]);
      }
    }
    if (left) setSaid((s) => [`This invitation has room for ${room} ${room === 1 ? "photo" : "photos"}, so ${left === 1 ? "one was" : `${left} were`} left out.`, ...s]);
    for (const i of places) busy.current.delete(i);
    setOpening([...busy.current]);
  }

  return {
    opening,
    said,
    add,
    change,
    remove: (i: number) => {
      const old = now()[i];
      change(i, null);
      if (old) forgetPhotos([old.id]);
      setSaid([]);
    },
    /** The two frames change photos. One of them may be empty. */
    swap: (a: number, b: number) => {
      const list = now();
      put(list.map((p, i) => (i === a ? list[b] : i === b ? list[a] : p)));
    },
    count: countPhotos,
  };
}
export type PhotoWork = ReturnType<typeof usePhotos>;
