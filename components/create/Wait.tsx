import { TemplateTop } from "./TemplateStep";

/**
 * The page as it is sent, before the address and what this tab remembers have been read: the top of the first step.
 * With a template in the address another step will open, so then nothing is shown yet.
 * It is as tall as the window, so the footer never jumps.
 */
export const Wait = () => (
  <div className="studio-body studio-wait" data-step="template">
    <section className="work" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: "if(location.search.length>1)document.currentScript.parentElement.style.visibility='hidden'" }} />
      <TemplateTop />
    </section>
  </div>
);
