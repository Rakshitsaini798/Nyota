/* eslint-disable @next/next/no-img-element -- template pictures of unknown size, already the right shape */
import type { Video } from "@/content/videos";

/** One still picture from a template's video. Empty until the template has one. */
export const SceneSlot = ({ src, name, n, ratio }: { src: string; name: string; n: number; ratio: Video["ratio"] }) => (
  <div className="scene-slot" style={{ aspectRatio: ratio.replace(":", " / ") }}>
    {src ? (
      <img src={src} alt={`Scene ${n} of ${name}`} loading="lazy" />
    ) : (
      <p>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="7" width="32" height="26" rx="3" />
          <circle cx="13.5" cy="16" r="3" />
          <path d="M4 29L14.5 21.5L20 25.5L28 18L36 25" />
        </svg>
        Scene {n} image
      </p>
    )}
  </div>
);
