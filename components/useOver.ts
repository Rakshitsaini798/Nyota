import { useCallback, useEffect, useRef } from "react";
import { showDialog } from "./showDialog";

/** True while something lies open over the page. The next address then takes the place of its entry in the browser's history. */
export const isOver = () => !!history.state?.over;

/** To another address: with an entry of its own, or in the place of the one that belongs to an open dialog. */
export const moveTo = (url: string, state: object | null = null) => history[isOver() ? "replaceState" : "pushState"](state, "", url);

/**
 * A dialog that the phone's back button closes, without leaving the page. While it is open the history has one entry more.
 * Closing it in any other way takes that entry out again. Links inside it have `replace` and call `leave`, so the new page
 * takes the place of the entry, and "back" leads to the page the dialog was opened on.
 */
export function useOver() {
  const dialog = useRef<HTMLDialogElement>(null);
  /** The address when it was opened, as long as its entry is there. */
  const from = useRef("");
  useEffect(() => {
    // Not every page that may have the dialog shows it
    const el = dialog.current;
    if (!el) return;
    const back = () => {
      if (!from.current) return;
      from.current = "";
      el.close();
    };
    const closed = () => {
      if (el.open || !from.current) return;
      const same = location.href === from.current;
      from.current = "";
      if (!isOver()) return;
      // Filters that were chosen in it are in the address, and stay
      if (same) history.back();
      else history.replaceState({ over: false }, "");
    };
    addEventListener("popstate", back);
    el.addEventListener("close", closed);
    return () => {
      removeEventListener("popstate", back);
      el.removeEventListener("close", closed);
    };
  }, []);

  const open = useCallback(() => {
    showDialog(dialog.current);
    if (from.current) return;
    from.current = location.href;
    history.pushState({ over: true }, "");
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);
  const leave = useCallback(() => {
    from.current = "";
    dialog.current?.close();
  }, []);
  return { dialog, open, close, leave };
}
