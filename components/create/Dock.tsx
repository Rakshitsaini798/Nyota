import { Reel } from "@/components/templates/Reel";
import type { Template } from "@/content/templates";
import type { Next } from "./Stage";

type Props = {
  template: Template;
  /** The large words in the bar. */
  name: string;
  /** The small line under them. */
  note: string;
  /** Opens the large preview, from the thumbnail and the words. */
  onLook: () => void;
  /** The button to go on. Without one, the bar offers the card, or the story of several events. */
  next: Next;
  story: boolean;
};

/**
 * Phones and tablets: the floating bar at the bottom, with the large preview and the button to go on.
 * It keeps its own place at the end of the page, so it never covers the last row or the footer.
 */
export const Dock = ({ template, name, note, onLook, next, story }: Props) => (
  <div className="dock">
    <div className="dock-in">
      <button type="button" className="dock-look" aria-haspopup="dialog" onClick={onLook}>
        <Reel key={template.slug} template={template} kind="thumb" />
        <span>
          <strong className="display">{name}</strong>
          <span>{note}</span>
        </span>
        <span className="sr-only">. Open the large preview</span>
      </button>
      {next ? (
        <button type="button" className={`btn ${next.quiet ? "btn-line" : ""}`} onClick={next.go}>
          {next.short ?? "Continue"}
        </button>
      ) : (
        <button type="button" className="btn btn-line" onClick={onLook}>
          {story ? "See story" : "See card"}
        </button>
      )}
    </div>
  </div>
);
