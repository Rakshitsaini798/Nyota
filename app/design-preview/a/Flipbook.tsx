"use client";

import { useEffect, useRef } from "react";
import { c, Marigolds, pen } from "./cast";
import { book, PAGES } from "./flip";

const Wing = ({ fill }: { fill: string }) => (
  <>
    <path d="M22 6C6 -46 -40 -92 -104 -112C-100 -94 -92 -82 -82 -74C-94 -76 -106 -78 -116 -84C-110 -62 -96 -48 -78 -42C-88 -42 -98 -42 -108 -46C-94 -16 -58 4 -22 14Z" fill={fill} {...pen} strokeWidth="3" />
    <path d="M-78 -72C-54 -58 -32 -38 -16 -10M-76 -42C-58 -36 -40 -22 -28 -4" {...pen} strokeWidth="2" />
  </>
);

/** One page: Nyota's dove, its envelope, and what is inside. */
function Page() {
  const b = (n: string) => ({ "data-b": n });
  return (
    <svg data-sheet="" viewBox="0 0 720 440" fill="none" aria-hidden="true">
      <path d="M0 0H720V440H0Z" fill="#fffaf4" />
      <path d="M0 372Q180 338 360 366T720 356V440H0Z" fill={c.spring} />
      <path d="M0 372Q180 338 360 366T720 356" {...pen} strokeWidth="3" />
      <g {...b("cloud")}>
        {[
          [150, 90],
          [520, 66],
          [860, 104],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}h92a20 20 0 0 0 0 -40a32 32 0 0 0 -58 -8a24 24 0 0 0 -40 14a17 17 0 0 0 6 34Z`} fill={c.mint} {...pen} strokeWidth="2.4" />
        ))}
      </g>
      <g {...b("petals")}>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d="M0 -13C12 -8 12 8 0 13C-12 8 -12 -8 0 -13Z" fill={[c.deep, c.gold, c.coral, c.teal, c.rose][i % 5]} {...pen} strokeWidth="1.6" />
        ))}
      </g>
      <g {...b("note")}>
        <path d="M-96 -62H96V62H-96Z" fill={c.deep} {...pen} strokeWidth="3" />
        <g {...b("flapB")}>
          <path d="M-96 0L0 -72L96 0Z" fill={c.rose} {...pen} strokeWidth="3" />
        </g>
        <g {...b("card")}>
          <path d="M-74 -52H74V52H-74Z" fill="#fff" {...pen} strokeWidth="3" />
          <path d="M-66 -44H66V44H-66Z" fill={c.butter} stroke={c.gold} strokeWidth="2" />
          <g {...b("play")}>
            <circle r="29" fill={c.wine} {...pen} strokeWidth="2.6" />
            <path d="M-8 -13L14 0L-8 13Z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </g>
        <path d="M-96 -62L0 14L96 -62V62H-96Z" fill={c.rose} {...pen} strokeWidth="3" />
        <path d="M-96 62L-22 -2M96 62L22 -2" {...pen} strokeWidth="2.4" />
        <g {...b("flap")}>
          <path d="M-96 0L0 78L96 0Z" fill={c.rose} {...pen} strokeWidth="3" />
          <circle cy="62" r="13" fill={c.gold} {...pen} strokeWidth="2.4" />
        </g>
      </g>
      <g {...b("bird")}>
        <g {...b("wingB")}>
          <Wing fill={c.aqua} />
        </g>
        <path d="M-72 22C-96 30 -118 34 -142 32C-132 42 -120 46 -106 46C-116 54 -124 60 -128 70C-100 72 -76 60 -58 48C-20 66 34 58 52 22C56 10 54 2 62 -8L84 -6C76 -20 62 -30 46 -26C28 -22 26 -2 6 8C-20 20 -46 16 -72 22Z" fill="#fff" {...pen} strokeWidth="3" />
        <path d="M62 -8L88 -4L66 2Z" fill={c.gold} {...pen} strokeWidth="2.4" />
        <circle cx="50" cy="-12" r="3" fill={c.line} />
        <g {...b("wingF")}>
          <Wing fill="#fff" />
        </g>
      </g>
      <text {...b("num")} x="684" y="418" textAnchor="end" className="a-page-num">
        1
      </text>
    </svg>
  );
}

/** An extra moment: a small film you play with your own hands. */
export function Flipbook() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const b = book(ref.current!);
    const input = ref.current!.querySelector("input")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const quiet = () => b.still(calm.matches);
    const move = () => b.drag(Number(input.value));
    const hold = () => b.hold(true);
    const free = () => b.hold(false);
    quiet();
    calm.addEventListener("change", quiet);
    input.addEventListener("input", move);
    input.addEventListener("pointerdown", hold);
    addEventListener("pointerup", free);
    return () => {
      calm.removeEventListener("change", quiet);
      input.removeEventListener("input", move);
      input.removeEventListener("pointerdown", hold);
      removeEventListener("pointerup", free);
    };
  }, []);

  return (
    <section ref={ref} className="a-flip">
      <div className="a-flip-words">
        <h2 className="display">
          Every film begins <em>as pages</em>
        </h2>
        <p>Scroll, or slide the knob, and watch your invitation arrive.</p>
      </div>
      <div className="a-pad">
        <div className="a-pad-block" />
        <div className="a-sheet">
          <Page />
        </div>
        <div data-page="" className="a-sheet a-sheet-top">
          <Page />
        </div>
        <div data-over="" className="a-sheet a-sheet-over" />
        <svg className="a-pad-bind" viewBox="0 0 720 60" fill="none" aria-hidden="true">
          <path d="M0 8H720V46H0Z" fill={c.teal} {...pen} strokeWidth="3" />
          <Marigolds r={11} at={Array.from({ length: 27 }, (_, i) => [18 + i * 26.3, 27])} />
        </svg>
      </div>
      <label className="a-slide">
        <span className="sr-only">Turn the pages of the flipbook</span>
        <span aria-hidden="true" className="a-slide-line">
          <i data-fill="" />
        </span>
        <input type="range" min="0" max="1" step={0.5 / (PAGES - 1)} defaultValue="0" />
      </label>
    </section>
  );
}
