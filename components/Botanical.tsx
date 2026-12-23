/**
 * Signature motif: rose stems ending in open circles, inside a faint ring.
 * Drawn around an upright frame in the middle (x 180 to 540), which hides the
 * stem bases. With `draw`, the stems draw themselves once on page load.
 */
const stems = [
  // d, tip, when the stem starts and when its circle appears (ms)
  { d: "M440 650C500 560 618 420 628 168", tip: [628, 162], at: 0, bud: 480 },
  { d: "M270 660C190 610 96 500 104 300", tip: [104, 294], at: 80, bud: 560 },
  { d: "M563 445C598 440 622 420 632 397", tip: [634, 391], at: 160, bud: 610 },
  { d: "M594 366C570 320 562 270 574 227", tip: [575, 221], at: 230, bud: 680 },
  { d: "M115 434C138 410 150 380 148 347", tip: [148, 341], at: 300, bud: 760 },
];

export function Botanical({ draw = false, className = "" }: { draw?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 720 720"
      fill="none"
      stroke="var(--color-rose)"
      aria-hidden="true"
      className={`botanical ${draw ? "botanical-draw" : ""} ${className}`}
    >
      <circle cx="360" cy="360" r="340" opacity=".45" />
      {stems.map((s) => (
        <path key={s.d} className="stem" d={s.d} pathLength={1} style={{ animationDelay: `${s.at}ms` }} />
      ))}
      {stems.map((s) => (
        <circle
          key={s.d}
          className="bud"
          cx={s.tip[0]}
          cy={s.tip[1]}
          r="6"
          fill="var(--color-white)"
          style={{ animationDelay: `${s.bud}ms` }}
        />
      ))}
    </svg>
  );
}

/** The same motif as one whole sprig, for places without a frame in the middle. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 534 534" fill="none" stroke="var(--color-rose)" aria-hidden="true" className={className}>
      <circle cx="267" cy="267" r="265" opacity=".45" />
      <path d="M214 492C262 412 312 366 340 335C410 252 474 166 479 76" />
      <path d="M370 298C352 248 346 200 359 154" />
      <path d="M322 354C366 340 404 312 431 282" />
      <path d="M268 412C214 372 186 316 190 250" />
      <g fill="var(--color-white)">
        <circle cx="479" cy="71" r="5" />
        <circle cx="360" cy="149" r="5" />
        <circle cx="434" cy="278" r="5" />
        <circle cx="190" cy="245" r="5" />
      </g>
    </svg>
  );
}
