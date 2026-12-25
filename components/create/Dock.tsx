import type { Template } from "@/content/templates";
import { Reel } from "./Reel";
import type { Next } from "./Stage";

type Props = {
  template: Template | undefined;
  /** The small line under the name. */
  note: string;
  /** What the thumbnail and the name open. */
  look: { name: string; open: () => void };
  /** The button to go on. Without one, the bar offers the card. */
  next: Next;
};

/**
 * The floating bar at the bottom: what is chosen, and the button to go on. It keeps its own place at the
 * end of the page, so it never covers the last row or the footer. Empty until a template is chosen.
 */
export const Dock = ({ template, note, look, next }: Props) => (
  <div className="dock" data-on={template ? "" : undefined} inert={!template}>
    <div className="dock-in">
      {template && (
        <>
          <button type="button" className="dock-look" aria-haspopup="dialog" onClick={look.open}>
            <Reel key={template.slug} template={template} kind="thumb" />
            <span>
              <strong className="display">{template.name}</strong>
              <span>{note}</span>
            </span>
            <span className="sr-only">. {look.name}</span>
          </button>
          {next ? (
            <button type={next.form ? "submit" : "button"} form={next.form} className="btn" onClick={next.go}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn-line" onClick={look.open}>
              See card
            </button>
          )}
        </>
      )}
    </div>
  </div>
);
