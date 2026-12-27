import { type Template, videoOf } from "@/content/templates";
import { colourOf } from "./colours";
import { Drawing } from "./Drawing";
import { Film } from "./Film";
import "./reel.css";

/**
 * A template's video in its frame, everywhere on the website. Until there is one, the frame is a flat
 * colour with a small drawing for the occasion.
 *
 * "card" is a still that plays silently while the mouse is on the [data-plays] around it, "stage" is the
 * large one with play, pause and sound, and "thumb" is only a still. `play` is for "stage".
 */
export function Reel({ template, kind, play = true }: { template: Template; kind: "card" | "stage" | "thumb"; play?: boolean }) {
  const video = videoOf(template);
  const { back, line } = colourOf(template);
  const drawing = <Drawing of={template.occasion} />;
  return (
    <div className="reel" data-kind={kind} style={{ background: back, color: line }}>
      {video.src ? (
        <Film key={video.src} {...video} kind={kind} play={play}>
          {drawing}
        </Film>
      ) : (
        drawing
      )}
    </div>
  );
}
