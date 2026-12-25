import type { ReactNode } from "react";
import { details } from "@/content/details";
import { HelpShell } from "./HelpShell";

export type Part = { id: string; name: string; text: ReactNode };

/** One reading layout for Terms, Privacy and Refunds: the contents beside the text, or above it on phones. */
export const Legal = ({ title, intro, parts }: { title: ReactNode; intro: string; parts: Part[] }) => (
  <HelpShell>
    <section className="band band-blush legal-top">
      <div className="top">
        <h1 className="display">{title}</h1>
        {!details.legalReviewed && <p className="legal-draft">Draft, needs review before launch</p>}
        <p>{intro}</p>
      </div>
    </section>
    <div className="band band-end legal">
      <nav aria-label="On this page" className="legal-list">
        <ol role="list">
          {parts.map(({ id, name }) => (
            <li key={id}>
              <a href={`#${id}`}>{name}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="legal-text">
        {parts.map(({ id, name, text }) => (
          <section key={id} id={id} aria-labelledby={`${id}-h`}>
            <h2 id={`${id}-h`} className="display">
              {name}
            </h2>
            {text}
          </section>
        ))}
      </div>
    </div>
  </HelpShell>
);
