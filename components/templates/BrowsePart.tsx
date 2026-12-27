import { Suspense } from "react";
import { Rise } from "@/components/Rise";
import type { OccasionSlug } from "@/content/occasions";
import { Browse, List } from "./Browse";
import { Top } from "./Top";

/**
 * The page is made in advance with every template on it. When the address has filters in it, or says
 * that someone is on the way to Create, that first version is kept out of sight until this is applied, a moment later.
 */
export const BrowsePart = ({ only }: { only?: OccasionSlug }) => (
  <Suspense
    fallback={
      <div>
        <script dangerouslySetInnerHTML={{ __html: "if(location.search.length>1)document.currentScript.parentElement.style.visibility='hidden'" }} />
        {!only && <Top to={null} />}
        <List only={only} search="" />
      </div>
    }
  >
    <Browse only={only} />
    <Rise />
  </Suspense>
);
