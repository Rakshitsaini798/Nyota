import { Suspense } from "react";
import { Rise } from "@/components/Rise";
import type { OccasionSlug } from "@/content/occasions";
import { Browse, List } from "./Browse";
import { Top } from "./Top";

/**
 * Which of the two lists the address asks for, before the rest of the page is ready. With filters in the address, or a
 * design that was chosen earlier in this tab, the list is kept out of sight until they are applied.
 */
const look = `{const q=new URLSearchParams(location.search);
document.currentScript.parentElement.dataset.show=(q.get('events')=='all'?'several':'one')+(q.get('to')&&sessionStorage.getItem('nyota-create')||['occasion','language','style','q'].some(k=>q.get(k))?' later':'')}`;

/** The heading, and every template for one event or for all of them, made in advance. */
export const BrowsePart = ({ only }: { only?: OccasionSlug }) => (
  <>
    {!only && <Top />}
    <Suspense
      fallback={
        <div className="early" data-show="one">
          <script dangerouslySetInnerHTML={{ __html: look }} />
          <div data-part="one">
            <List only={only} search="" />
          </div>
          {!only && (
            <div data-part="several">
              <List search="events=all" />
            </div>
          )}
        </div>
      }
    >
      <Browse only={only} />
      <Rise />
    </Suspense>
  </>
);
