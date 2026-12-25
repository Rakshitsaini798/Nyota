import { Suspense } from "react";
import { Rise } from "@/components/Rise";
import type { OccasionSlug } from "@/content/occasions";
import { Browse, List } from "./Browse";

/**
 * The page is made in advance with every template on it. When the address has filters in it,
 * that first version is kept out of sight until they are applied, a moment later.
 */
export const BrowsePart = ({ only }: { only?: OccasionSlug }) => (
  <Suspense
    fallback={
      <div>
        <script dangerouslySetInnerHTML={{ __html: "if(location.search.length>1)document.currentScript.parentElement.style.visibility='hidden'" }} />
        <List only={only} search="" />
      </div>
    }
  >
    <Browse only={only} />
    <Rise />
  </Suspense>
);
