import { useEffect } from "react";

/**
 * Phones draw their keyboard over the page. This lifts the bar at the bottom above it (`--keys` in the styles),
 * and keeps the field that is being filled in between the header and the bar.
 */
export function useKeyboard() {
  useEffect(() => {
    const view = window.visualViewport;
    if (!view || !matchMedia("(pointer: coarse)").matches) return;
    const root = document.documentElement;
    let wait = 0;
    const look = () => {
      // Pinching the page larger also makes the view smaller, but opens no keyboard
      const keys = view.scale > 1.05 ? 0 : Math.max(0, Math.round(root.clientHeight - view.height - view.offsetTop));
      const open = keys > 120;
      root.style.setProperty("--keys", open ? `${keys}px` : "0px");
      root.toggleAttribute("data-keys", open);
      cancelAnimationFrame(wait);
      if (open) wait = requestAnimationFrame(show);
    };
    const show = () => {
      const field = document.activeElement;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.closest(".chapter-page")) return;
      const box = (field.closest(".entry, .scribe") ?? field).getBoundingClientRect();
      const top = view.offsetTop + (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 12;
      const bottom = (document.querySelector(".dock-in")?.getBoundingClientRect().top ?? view.offsetTop + view.height) - 12;
      if (box.bottom > bottom) scrollBy({ top: Math.min(box.bottom - bottom, box.top - top), behavior: "instant" });
      else if (box.top < top) scrollBy({ top: box.top - top, behavior: "instant" });
    };
    const focus = () => root.hasAttribute("data-keys") && requestAnimationFrame(show);
    view.addEventListener("resize", look);
    view.addEventListener("scroll", look);
    addEventListener("focusin", focus);
    // A long name grows by a line while it is typed
    addEventListener("input", focus);
    return () => {
      cancelAnimationFrame(wait);
      view.removeEventListener("resize", look);
      view.removeEventListener("scroll", look);
      removeEventListener("focusin", focus);
      removeEventListener("input", focus);
      root.style.removeProperty("--keys");
      root.removeAttribute("data-keys");
    };
  }, []);
}
