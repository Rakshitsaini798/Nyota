/** Moves the page just enough to show all of something between the header and the bar at the bottom, or else its top. */
export function bringIn(el: Element) {
  const box = el.getBoundingClientRect();
  const top = (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) + 16;
  const bar = document.querySelector(".dock-in")?.getBoundingClientRect();
  const bottom = (bar?.height ? bar.top : innerHeight) - 16;
  const way = box.top < top ? box.top - top : Math.max(0, Math.min(box.bottom - bottom, box.top - top));
  if (Math.abs(way) > 1) scrollBy({ top: way, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

/** Moves the card of an event to the top of the page, under the header, with the focus on its name. */
export function bringUp(event: string) {
  const card = document.querySelector<HTMLElement>(`[data-event="${event}"]`)!;
  card.querySelector<HTMLElement>("h3")!.focus({ preventScroll: true });
  const head = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  scrollBy({ top: card.getBoundingClientRect().top - head - 12, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
