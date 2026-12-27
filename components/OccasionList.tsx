import Link from "next/link";
import { type Occasion, occasions } from "@/content/occasions";

/** Links to the occasions, one line each. Leaves out the one whose page this is. */
export const OccasionList = ({ without }: { without?: Occasion["slug"] }) => (
  <ul role="list" className="lines">
    {occasions
      .filter((o) => o.slug !== without)
      .map((o) => (
        <li key={o.slug}>
          <Link href={`/occasions/${o.slug}`}>
            <span className="display">{o.name}</span>
            <span>{o.line}</span>
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 7H25M19 1L25 7L19 13" />
            </svg>
          </Link>
        </li>
      ))}
  </ul>
);
