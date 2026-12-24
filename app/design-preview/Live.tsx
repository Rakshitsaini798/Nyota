"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { scenes as sceneA } from "./a/scenes";
import { scenes as sceneB } from "./b/scenes";
import { scenes as sceneC } from "./c/scenes";
import { inPhone, Rig, type Setup } from "./engine";

const scenes: Record<string, Setup> = { ...sceneA, ...sceneB, ...sceneC };

type Props = {
  /** Which effect to run, e.g. "a-weddings". */
  scene: string;
  /** With an address it is a link; without one it only responds. */
  href?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** Seconds for the main effect. */
  time?: number;
  /** Play once by itself when it first appears, on every device. */
  intro?: boolean;
};

/**
 * Anything that comes alive. A mouse or keyboard focus runs the effect and
 * leaving reverses it. On touch screens it plays once as it scrolls into view,
 * so a tap always just opens the link.
 */
export function Live({ scene, href, className = "", style, children, time, intro = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const rig = new Rig(el, scenes[scene], time);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = inPhone();
    const touch = matchMedia(phone ? "all" : "(hover: none)");
    let hover = false;
    let focus = false;
    let played = false;
    let rest = 0;

    const sync = () => {
      const live = hover || focus;
      // Once it has played by itself, it stays in its finished pose
      const stay = still.matches || (played && (touch.matches || intro));
      el.toggleAttribute("data-live", live);
      el.toggleAttribute("data-on", live || stay);
      if (still.matches) return;
      clearTimeout(rest);
      rig.set(live || stay, live);
    };
    const enter = (e: PointerEvent) => {
      if (phone || e.pointerType === "touch") return;
      hover = true;
      at(e);
      sync();
    };
    const leave = (e: PointerEvent) => {
      if (phone || e.pointerType === "touch") return;
      hover = false;
      sync();
    };
    const at = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rig.tx = (e.clientX - r.left) / r.width;
      rig.ty = (e.clientY - r.top) / r.height;
    };
    const focusIn = () => {
      if (!el.matches(":focus-visible")) return;
      focus = true;
      sync();
    };
    const focusOut = () => {
      focus = false;
      sync();
    };

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointermove", at);
    el.addEventListener("focus", focusIn);
    el.addEventListener("blur", focusOut);

    const near = new IntersectionObserver(([e]) => rig.visible(e.isIntersecting), { rootMargin: "80px" });
    near.observe(el);
    const arrive = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || played || still.matches || !(touch.matches || intro)) return;
        played = true;
        el.setAttribute("data-on", "");
        rig.set(true, true);
        rest = window.setTimeout(sync, 2600);
      },
      { threshold: intro ? 0.15 : 0.45 },
    );
    arrive.observe(el);

    const mode = () => {
      if (still.matches) rig.pose(1);
      sync();
    };
    if (still.matches) mode();
    still.addEventListener("change", mode);
    el.setAttribute("data-ready", "");

    return () => {
      clearTimeout(rest);
      near.disconnect();
      arrive.disconnect();
      still.removeEventListener("change", mode);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointermove", at);
      el.removeEventListener("focus", focusIn);
      el.removeEventListener("blur", focusOut);
      rig.stop();
    };
  }, [scene, time, intro]);

  const props = { className: `live ${className}`, style, "data-scene": scene };
  return href ? (
    <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} {...props}>
      {children}
    </a>
  ) : (
    <div ref={ref as React.RefObject<HTMLDivElement>} {...props}>
      {children}
    </div>
  );
}
