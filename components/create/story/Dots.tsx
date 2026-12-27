"use client";

import type { Draft } from "../draft";
import { scenesOf } from "./scenes";

/** One small dot for each scene, under the phone. The one that is shown says its name. */
export function Dots({
  draft,
  scene,
  onScene,
  away,
}: {
  draft: Draft;
  scene: string;
  onScene: (id: string) => void;
  /** Keeps its place, unseen, while the template's video is shown. */ away?: boolean;
}) {
  const scenes = scenesOf(draft);
  const at = Math.max(
    0,
    scenes.findIndex((s) => s.id === scene),
  );
  return (
    <div className="dots" role="group" aria-label="Scenes" inert={away} data-away={away ? "" : undefined}>
      {scenes.map((s, i) => (
        <button key={s.id} type="button" aria-label={s.name} title={i === at ? undefined : s.name} aria-current={i === at ? "true" : undefined} onClick={() => onScene(s.id)}>
          {i === at ? <span>{s.name}</span> : <i />}
        </button>
      ))}
    </div>
  );
}
