"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Rig } from "../engine";
import { scenes } from "./scenes";

/** Marches only while on screen, and can always be stopped. */
export function Parade({ children, loop }: { children: ReactNode; loop: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rig = useRef<Rig | null>(null);
  const [on, setOn] = useState(true);

  useEffect(() => {
    const el = ref.current!;
    const r = (rig.current = new Rig(el, scenes["b-parade"]));
    const near = new IntersectionObserver(([e]) => r.visible(e.isIntersecting));
    near.observe(el);
    const at = (e: PointerEvent) => {
      r.tx = (e.clientX - el.getBoundingClientRect().left) / el.clientWidth;
    };
    el.parentElement!.addEventListener("pointermove", at);
    const first = matchMedia("(prefers-reduced-motion: reduce)").matches ? requestAnimationFrame(() => setOn(false)) : 0;
    return () => {
      cancelAnimationFrame(first);
      near.disconnect();
      r.stop();
    };
  }, []);

  useEffect(() => {
    rig.current?.set(on, on);
  }, [on]);

  return (
    <>
      <div ref={ref} className="b-track" data-loop={loop} aria-hidden="true">
        {children}
      </div>
      <button type="button" className="b-stop" onClick={() => setOn((v) => !v)}>
        {on ? "Pause the baraat" : "Start the baraat"}
      </button>
    </>
  );
}
