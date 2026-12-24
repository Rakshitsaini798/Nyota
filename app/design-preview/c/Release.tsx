"use client";

import { useRef, useState, type FormEvent } from "react";

type Lit = { id: number; name: string; x: number; y: number; w: number };

/** Where names settle in the sky, in order. */
const places = [
  [47, 20, 9.5],
  [66, 34, 8],
  [83, 16, 10.5],
  [57, 47, 7],
  [74, 56, 9],
  [90, 44, 7.5],
  [40, 44, 7],
  [62, 8, 7.5],
] as const;
const first: Lit[] = [
  { id: -1, name: "Nani", x: 83, y: 16, w: 10.5 },
  { id: -2, name: "Chachu", x: 66, y: 34, w: 8 },
  { id: -3, name: "Everyone", x: 90, y: 47, w: 7.5 },
];

export function Lantern({ children, wet }: { children?: string; wet?: boolean }) {
  return (
    <>
      <svg viewBox="-60 -80 120 160" aria-hidden="true">
        <use href={wet ? "#c-paper" : "#c-lantern"} x="-60" y="-80" width="120" height="160" />
      </svg>
      {children && <span>{children}</span>}
    </>
  );
}

/** Write a name on a lantern and let it go. Names never leave this page. */
export function Release() {
  const [lit, setLit] = useState(first);
  const [said, setSaid] = useState("");
  const count = useRef(0);
  const input = useRef<HTMLInputElement>(null);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const name = input.current!.value.trim();
    if (!name) {
      setSaid("Write a name first.");
      input.current!.focus();
      return;
    }
    const n = count.current++;
    const [x, y, w] = places[n % places.length];
    // A new lantern takes the place of whoever was there
    setLit((l) => [...l.filter((o) => o.x !== x), { id: n, name, x, y, w }]);
    setSaid(`A lantern for ${name} is in the sky.`);
    input.current!.value = "";
  };

  return (
    <>
      <ul className="c-names" aria-label="Lanterns in the sky">
        {lit.map((l) => (
          <li key={l.id} className={l.id < 0 ? "" : "c-new"} style={{ "--lx": l.x, "--ly": l.y, "--lw": l.w, "--fs": Math.min(0.2, 1.06 / l.name.length) } as React.CSSProperties}>
            <Lantern>{l.name}</Lantern>
          </li>
        ))}
      </ul>
      <div className="c-mirror" aria-hidden="true">
        {lit.map((l) => (
          <span key={l.id} className={l.id < 0 ? "c-dip" : "c-dip c-sink"} style={{ "--lx": l.x, "--ly": l.y, "--lw": l.w } as React.CSSProperties}>
            <Lantern wet />
          </span>
        ))}
      </div>
      <form onSubmit={send} className="c-form">
        <label htmlFor="c-name">Who are you inviting first?</label>
        <div>
          <input id="c-name" ref={input} maxLength={12} autoComplete="off" placeholder="A name" aria-describedby="c-note" />
          <button type="submit" className="c-btn">
            <span>Release a lantern</span>
          </button>
        </div>
        <p id="c-note">The name stays on this screen. It is not saved or sent.</p>
        <p role="status">{said}</p>
      </form>
    </>
  );
}
