"use client";

import { type ReactNode, useLayoutEffect, useRef, useSyncExternalStore } from "react";

/** Whether the page's own large button is on the screen. Null on a page that has none. */
let inView: boolean | null = null;
const listeners = new Set<() => void>();
const tell = (now: boolean | null) => {
  if (now === inView) return;
  inView = now;
  for (const listener of listeners) listener();
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useOwnButton = () =>
  useSyncExternalStore(
    subscribe,
    () => inView,
    () => null,
  );

/** Around the main button of a page. While it can be seen, the header does not repeat it. */
export function OwnButton({ children }: { children: ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const button = box.current!.firstElementChild!;
    const head = document.querySelector<HTMLElement>(".head")?.offsetHeight ?? 0;
    const watch = new IntersectionObserver(([e]) => tell(e.isIntersecting), { rootMargin: `${-head}px 0px 0px` });
    watch.observe(button);
    return () => {
      watch.disconnect();
      tell(null);
    };
  }, []);
  return (
    <span ref={box} className="contents">
      {children}
    </span>
  );
}
