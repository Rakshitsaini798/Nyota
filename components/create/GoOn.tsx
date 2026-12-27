import Link from "next/link";
import type { Template } from "@/content/templates";
import { type Draft, languageFor } from "./draft";
import { Forgetting } from "./Forgetting";
import { InvitationCard } from "./InvitationCard";
import { Phone } from "./Phone";
import { addressOf, choosing } from "./steps";

/** For someone who opens Create without a template, but has begun an invitation in this tab: as far as it is, and the way on. */
export const GoOn = ({ template, draft, missing }: { template: Template; draft: Draft; missing: boolean }) => (
  <>
    <section className="work go-on">
      <h1 className="display" tabIndex={-1}>
        Continue <em>your invitation</em>
      </h1>
      <p className="lead">
        {missing && "We could not find the template in that link. "}
        You have begun one with {template.name}, and everything you added is still here.
      </p>
      <div className="go-on-ways">
        <Link href={addressOf(template.slug)} className="btn btn-big">
          Continue
        </Link>
        <Link href={choosing.change} className="text-link">
          Change design
        </Link>
      </div>
      {/* Once nothing is left, Create.tsx opens the templates */}
      <Forgetting onRemoved={() => {}} />
    </section>
    <figure className="stage" aria-label="Your invitation so far">
      <Phone>
        <InvitationCard template={template} language={languageFor(template, draft)} draft={draft} filling />
      </Phone>
      <figcaption>Sample layout, not your final video</figcaption>
    </figure>
  </>
);
