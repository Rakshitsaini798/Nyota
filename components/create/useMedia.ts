import { useCallback, useSyncExternalStore } from "react";

/** Whether a media query matches. Only for things that differ in kind between devices. Sizes belong in the styles. */
export const useMedia = (query: string) =>
  useSyncExternalStore(
    useCallback(
      (tell: () => void) => {
        const list = matchMedia(query);
        list.addEventListener("change", tell);
        return () => list.removeEventListener("change", tell);
      },
      [query],
    ),
    () => matchMedia(query).matches,
    () => false,
  );

/** One chapter at a time, and the way on in the bar at the bottom. */
export const PHONE = "(width < 700px)";
/** A finger, so the device's own date and time pickers are better than ours. */
export const TOUCH = "(pointer: coarse)";
