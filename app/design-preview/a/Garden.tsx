"use client";

import { useEffect, useRef, useState } from "react";
import { Rig, trace, type El } from "../engine";
import { back, inOut, lerp, seg } from "../geom";

const kinds = ["poppy-rosewood", "poppy-terracotta", "poppy-plum", "mari-marigold", "daisy", "star"];
const NS = "http://www.w3.org/2000/svg";
const MOST = 34;

const make = (name: string, attrs: Record<string, string>) => {
  const el = document.createElementNS(NS, name) as unknown as El;
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

/** Flowers grow wherever the visitor points. A button does the same for keyboards. */
export function Garden() {
  const box = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const plant = useRef<(x?: number, y?: number) => void>(() => {});
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = box.current!;
    const field = svg.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const rigs: Rig[] = [];
    let n = 0;
    let last = { x: -999, y: -999 };

    plant.current = (x = root.clientWidth * (0.08 + Math.random() * 0.84), y = root.clientHeight * (0.68 + Math.random() * 0.2)) => {
      const h = root.clientHeight;
      const lean = (Math.random() - 0.5) * 90;
      const r = 20 + Math.random() ** 2 * 62;
      const g = make("g", {});
      const stem = make("path", {
        d: `M${x + lean} ${h + 20}C${x + lean * 1.3} ${lerp(h, y, 0.4)} ${x - lean * 0.7} ${lerp(h, y, 0.7)} ${x} ${y}`,
        stroke: "var(--ink)",
        "stroke-width": "1.3",
        pathLength: "1",
        "stroke-dasharray": "1 1",
      });
      const flower = make("g", {});
      flower.append(make("use", { href: `#a-${kinds[n % kinds.length]}` }));
      const leaf = make("g", {});
      leaf.append(make("use", { href: "#a-leaf" }));
      g.append(stem, leaf, flower);
      field.append(g);
      n++;
      setCount(n);
      const side = lean > 0 ? 1 : -1;
      const ly = lerp(h, y, 0.42);
      const rig = new Rig(
        root,
        () =>
          ({ p }) => {
            trace(stem, inOut(seg(p, 0, 0.7)));
            const k = back(seg(p, 0.45, 1), 1.8);
            flower.setAttribute("transform", `translate(${x} ${y}) rotate(${lerp(-70, 0, k)}) scale(${Math.max(0.001, (k * r) / 100)})`);
            leaf.setAttribute("transform", `translate(${x + lean * 0.62} ${ly}) rotate(${side * 58}) scale(${Math.max(0.001, back(seg(p, 0.3, 0.7)) * 0.34)})`);
          },
        0.9,
      );
      if (still.matches) rig.pose(1);
      else rig.set(true, false);
      rigs.push(rig);
      if (field.children.length > MOST) {
        const old = field.firstElementChild!;
        old.remove();
        rigs.shift()?.stop();
      }
    };

    const point = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - last.x, y - last.y) < 96 || y > r.height * 0.86) return;
      // Flowers keep clear of the words
      const w = words.current!.getBoundingClientRect();
      if (e.clientX > w.left - 40 && e.clientX < w.right + 30 && e.clientY > w.top && e.clientY < w.bottom + 40) return;
      last = { x, y };
      plant.current(x, y);
    };
    const drag = (e: PointerEvent) => e.pointerType !== "touch" && point(e);
    root.addEventListener("pointermove", drag);
    root.addEventListener("pointerdown", point);
    // A few to begin with, so the idea is clear
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        const small = root.clientWidth < 700;
        (small ? [[0.14, 0.76], [0.44, 0.84], [0.86, 0.7]] : [[0.07, 0.34], [0.15, 0.62], [0.9, 0.4]]).forEach(([x, y]) => plant.current(root.clientWidth * x, root.clientHeight * y));
      },
      { threshold: 0.3 },
    );
    seen.observe(root);
    return () => {
      seen.disconnect();
      root.removeEventListener("pointermove", drag);
      root.removeEventListener("pointerdown", point);
      rigs.forEach((r) => r.stop());
      field.replaceChildren();
    };
  }, []);

  return (
    <section ref={box} className="a-garden">
      <svg ref={svg} fill="none" aria-hidden="true" className="a-garden-field" />
      <div ref={words} className="a-garden-text">
        <h2 className="display">
          Grow one <em>for everyone</em> you are inviting
        </h2>
        <p>Move across the page, or tap anywhere, and a flower opens.</p>
        <button type="button" className="a-plant" onClick={() => plant.current()}>
          Plant a flower
        </button>
        <span className="sr-only" aria-live="polite">
          {count > 3 ? `${count} flowers` : ""}
        </span>
      </div>
    </section>
  );
}
