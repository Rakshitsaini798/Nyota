import { useEffect, useSyncExternalStore } from "react";

/**
 * The customer's photos. They are kept in this browser's own storage on the device (IndexedDB), because a tab's
 * storage is too small for them, and they are never sent anywhere. What is kept is a new, smaller copy made by
 * read.ts, without the hidden information of the original, such as the place where it was taken.
 *
 * Each photo is deleted 24 hours after it was added. A page can only do that while it is open, so it is checked
 * on every page of the website (components/Forget.tsx), and again and again while Create stays open.
 */
const NAME = "nyota-photos";
const SHELF = "photos";
const DAY = 24 * 60 * 60 * 1000;

type Saved = { id: string; at: number; bytes: ArrayBuffer };

let opening: Promise<IDBDatabase> | undefined;
const database = () =>
  (opening ??= new Promise<IDBDatabase>((done, fail) => {
    const ask = indexedDB.open(NAME, 1);
    ask.onupgradeneeded = () => ask.result.createObjectStore(SHELF, { keyPath: "id" }).createIndex("at", "at");
    ask.onerror = () => fail(ask.error);
    ask.onsuccess = () => {
      // Another tab may remove everything
      ask.result.onversionchange = () => ask.result.close();
      ask.result.onclose = () => (opening = undefined);
      done(ask.result);
    };
  }).catch((e) => {
    opening = undefined;
    throw e;
  }));

async function shelf<T>(mode: IDBTransactionMode, work: (shelf: IDBObjectStore) => IDBRequest<T>) {
  const db = await database();
  return new Promise<T>((done, fail) => {
    const act = db.transaction(SHELF, mode);
    const ask = work(act.objectStore(SHELF));
    act.oncomplete = () => done(ask.result);
    act.onerror = act.onabort = () => fail(act.error ?? ask.error);
  });
}

/** Photos that can be shown now: the address of the picture, or null when it is no longer there. */
const shown = new Map<string, string | null>();
const listeners = new Set<() => void>();
const show = (id: string, url: string | null) => {
  const old = shown.get(id);
  if (old) URL.revokeObjectURL(old);
  shown.set(id, url);
  for (const tell of listeners) tell();
};
const picture = (bytes: ArrayBuffer) => URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));

/** `false` when this browser does not let the page keep photos. They are then lost with a refresh. */
export async function keepPhoto(bytes: ArrayBuffer) {
  // Not crypto.randomUUID: a phone that opens the development site over Wi-Fi does not have it
  const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, "0")).join("");
  show(id, picture(bytes));
  try {
    await shelf("readwrite", (s) => s.put({ id, at: Date.now(), bytes } satisfies Saved));
    return { id, kept: true };
  } catch {
    return { id, kept: false };
  }
}

async function load(id: string) {
  if (shown.has(id)) return;
  try {
    const saved = await shelf<Saved | undefined>("readonly", (s) => s.get(id));
    if (!shown.has(id)) show(id, saved && saved.at > Date.now() - DAY ? picture(saved.bytes) : null);
  } catch {
    show(id, null);
  }
}

export function forgetPhotos(ids: string[]) {
  for (const id of ids) {
    show(id, null);
    shelf("readwrite", (s) => s.delete(id)).catch(() => {});
  }
}

/** Goes up when everything is removed, so that a photo which is still being opened is not added after that. */
let round = 0;
export const roundNow = () => round;

/** Every photo on this device, also those of a tab that has been closed. */
export async function forgetAllPhotos() {
  round++;
  for (const id of [...shown.keys()]) show(id, null);
  await shelf("readwrite", (s) => s.clear()).catch(() => {});
}

/** Deletes what is older than 24 hours, and says which photos those were. */
export async function forgetOldPhotos() {
  try {
    const old = (await shelf("readonly", (s) => s.index("at").getAllKeys(IDBKeyRange.upperBound(Date.now() - DAY)))) as string[];
    if (old.length) forgetPhotos(old);
    return old;
  } catch {
    return [];
  }
}

/** Which of these photos are no longer on this device: deleted after 24 hours, or removed in another tab. */
export async function goneOf(ids: string[]) {
  const here = await shelf("readonly", (s) => s.getAllKeys()).catch(() => null);
  return ids.filter((id) => (here ? !here.includes(id) : !shown.get(id)));
}

/** The address of a photo: undefined while it is being opened, null when it is gone. */
export function usePhoto(id: string | undefined) {
  useEffect(() => {
    if (id) load(id);
  }, [id]);
  return useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    () => (id ? shown.get(id) : undefined),
    () => undefined,
  );
}
