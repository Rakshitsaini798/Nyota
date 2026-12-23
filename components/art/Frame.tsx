import type { ReactNode } from "react";
import { Lotus, Marigold, scallopPath } from "./parts";

const line = { stroke: "var(--line)", strokeWidth: 1.5, strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;

/** Decorative surrounds for a video. They sit around the slot, never over it. */
export function Frame({ kind, children }: { kind: "arch" | "scallop" | "envelope"; children: ReactNode }) {
  if (kind === "scallop") {
    return <div className="frame-scallop">{children}</div>;
  }
  if (kind === "envelope") {
    return (
      <div>
        <svg viewBox="0 0 300 84" fill="none" aria-hidden="true" className="-mb-px block w-full">
          <path d="M1 84L139 7C146 3 154 3 161 7L299 84Z" fill="var(--frame-in)" {...line} />
        </svg>
        <div className="frame-body frame-pocket" style={{ background: "var(--frame)" }}>
          {children}
          <svg viewBox="0 0 276 58" fill="none" aria-hidden="true" className="block w-full">
            <path d="M0 58L112 10M276 58L164 10" {...line} />
            <path d={scallopPath(20, 12)} transform="translate(138 31)" fill="var(--frame-in)" {...line} />
            <circle cx="138" cy="31" r="12" stroke="var(--frame)" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div className="relative">
      <svg viewBox="0 0 300 84" fill="none" aria-hidden="true" className="-mb-px block w-full">
        <path d="M.8 85V62C.8 44 18 36 40 38C42 22 84 28 104 20C124 13 142 12 150 2C158 12 176 13 196 20C216 28 258 22 260 38C282 36 299.2 44 299.2 62V85" fill="var(--frame)" {...line} />
        <Lotus x={150} y={64} r={26} fill="var(--frame-in)" inner="var(--paper)" />
      </svg>
      <div className="frame-body" style={{ background: "var(--frame)" }}>
        {children}
      </div>
      <svg viewBox="-16 -16 32 32" aria-hidden="true" className="absolute -bottom-3 -left-3 w-7">
        <Marigold x={0} y={0} r={14} fill="var(--color-marigold)" heart="var(--color-marigold-soft)" />
      </svg>
      <svg viewBox="-16 -16 32 32" aria-hidden="true" className="absolute -right-3 -bottom-3 w-7">
        <Marigold x={0} y={0} r={14} fill="var(--color-marigold)" heart="var(--color-marigold-soft)" />
      </svg>
    </div>
  );
}
