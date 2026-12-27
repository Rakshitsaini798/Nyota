import { useRef, useState } from "react";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import { draftNow, type Placed, saveDraft, seatsOf, wayOf } from "../draft";
import type { Face } from "./face";
import { aimed, formOf } from "./frames";
import { readPhoto, Refused } from "./read";
import { forgetPhotos, keepPhoto, roundNow } from "./store";

/** Between the faces, or a little above the middle when none was found. */
const middleOf = (faces: Face[]) => {
  const [xs, ys] = [faces.map((f) => f.x), faces.map((f) => f.y)];
  return { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
};

/** Adding, replacing, changing and removing photos. Each one belongs to a person. `said` is what the customer should know. */
export function usePhotos(template: Template) {
  const [opening, setOpening] = useState<Seat[]>([]);
  const [said, setSaid] = useState<string[]>([]);
  /** Those that a photo is on its way to. */
  const busy = useRef(new Set<Seat>());

  const put = (seat: Seat, photo: Placed | null) => {
    const photos = { ...draftNow().photos };
    if (photo) photos[seat] = photo;
    else delete photos[seat];
    // From now on this is the customer's own choice, also with a design that starts with the other one
    saveDraft({ photos, ...(photo && { way: wayOf(template, draftNow()) ?? "" }) });
  };

  /** The first photo goes to the frame that was meant, and the others to the ones that are free. Says which frames were filled. */
  async function add(files: File[], to?: Seat): Promise<Seat[]> {
    if (!files.length) return [];
    const now = draftNow();
    const seats = seatsOf(template, now);
    const form = formOf(template.occasion, wayOf(template, now) ?? "one");
    const free = seats.filter((s) => !now.photos[s] && !busy.current.has(s) && s !== to);
    const places = (to ? [to, ...free] : free.length ? free : seats.length === 1 ? seats : []).slice(0, files.length);
    setSaid([]);
    for (const s of places) busy.current.add(s);
    setOpening([...busy.current]);
    const round = roundNow();
    /** The next frame to fill. A file that cannot be used leaves its frame to the one after it. */
    let n = 0;
    let left = 0;
    // One after the other: large photos opened together could be too much for a phone
    for (const file of files) {
      const seat = places[n];
      if (!seat) {
        left++;
        continue;
      }
      try {
        const { bytes, w, h, faces } = await readPhoto(file);
        if (round !== roundNow()) break;
        const { id, kept } = await keepPhoto(bytes);
        const old = draftNow().photos[seat];
        const photo: Placed = { id, w, h, x: 0.5, y: 0.4, zoom: 1 };
        // A portrait is of the clearest face, and a photo together of everyone
        put(seat, faces.length ? aimed(form, photo, middleOf(form === "arch" || form === "rosette" ? faces.slice(0, 1) : faces)) : photo);
        if (old) forgetPhotos([old.id]);
        n++;
        busy.current.delete(seat);
        setOpening([...busy.current]);
        if (!kept) setSaid((s) => [...s.filter((t) => !t.startsWith("This browser")), "This browser does not let us keep photos, so they will be gone after a refresh."]);
      } catch (e) {
        setSaid((s) => [...s, e instanceof Refused ? e.message : "This photo could not be opened. Please try a JPG."]);
      }
    }
    if (left)
      setSaid((s) => [
        places.length
          ? `There is room for ${seats.length === 1 ? "one photo" : "two photos"} here, so ${left === 1 ? "one was" : `${left} were`} left out.`
          : "Both portraits have a photo. Drop the new one on the one it should replace.",
        ...s,
      ]);
    for (const s of places) busy.current.delete(s);
    setOpening([...busy.current]);
    return round === roundNow() ? places.slice(0, n) : [];
  }

  return {
    opening,
    said,
    add,
    change: put,
    remove: (seat: Seat) => {
      const old = draftNow().photos[seat];
      put(seat, null);
      if (old) forgetPhotos([old.id]);
      setSaid([]);
    },
  };
}
