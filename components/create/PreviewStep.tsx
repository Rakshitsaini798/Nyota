import { type Language, languageOf } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Draft } from "./draft";
import { InvitationCard } from "./InvitationCard";
import type { Step } from "./steps";

export function PreviewStep({ template, draft, language, go }: { template: Template; draft: Draft; language: Language; go: (step: Step) => void }) {
  return (
    <div className={`look look-${template.shape === "9:16" ? "upright" : "wide"}`}>
      <div className="look-words">
        <h2 className="display" tabIndex={-1}>
          Read it <em>once more</em>
        </h2>
        <p className="lead">
          These are your details in {languageOf(language).name}. Check every spelling, the day and the time. The video itself will have the look of {template.name}.
        </p>
      </div>
      <div className="moves">
        <button type="button" className="btn btn-big" onClick={() => go("review")}>
          Continue to review
        </button>
        <button type="button" className="link" onClick={() => go("details")}>
          Edit details
        </button>
      </div>
      <figure>
        <figcaption className="tag">Sample layout, not your final video</figcaption>
        <InvitationCard template={template} language={language} details={draft.details} />
      </figure>
    </div>
  );
}
