"use client";

import { useSent } from "@/components/useSent";
import { chapters } from "@/content/chapters";
import { languages } from "@/content/languages";
import { templates } from "@/content/templates";

/** The designs that begin with the words below: a frame for each of the two, and no language that is missing. */
const usual = templates.filter((t) => t.photos[0] === "each" && t.languages.length === languages.length).map((t) => t.slug);

const look = `(()=>{const q=new URLSearchParams(location.search),t=q.get('template'),d=sessionStorage.getItem('nyota-create');
if(!t&&!d)location.replace('/templates?to=begin');
else if(!d&&!q.get('step')&&${JSON.stringify(usual)}.includes(t))document.documentElement.setAttribute('data-waited','')})()`;

/**
 * The page as it is sent, before the address and what this tab remembers have been read. It is as tall as the window, so
 * the footer never jumps. On a phone, someone who begins a new invitation already sees the first chapter with its title.
 * Someone who comes without a template and has nothing to go on with is sent to the templates here already.
 */
export function Wait() {
  const sent = useSent();
  const [names] = chapters;
  return (
    <div className="studio-body studio-wait" data-step="details">
      {sent && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: look }} />}
      <div className="work" aria-hidden="true">
        <ol className="marks" role="list">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <span className="mark" aria-current={i ? undefined : "step"}>
                <span>{c.short}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="wait-design" />
        <div className="chapters" data-one="">
          <div className="chapter" data-chapter="names" data-open="">
            <div className="pleat pleat-page">
              <div>
                <div className="chapter-page">
                  <p className="display wait-title">
                    {names.title[0]} <em>{names.title[1]}</em>
                  </p>
                  <p className="chapter-line">
                    {names.line} Photos{"\u00a0"}are{"\u00a0"}optional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
