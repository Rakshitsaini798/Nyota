"use client";

import Link from "next/link";
import { begun, useDraft } from "@/components/create/draft";
import { addressOf } from "@/components/create/steps";
import { templateOf } from "@/content/templates";
import { Reel } from "./Reel";

const usual = {
  title: (
    <>
      All <em>templates</em>
    </>
  ),
  line: "Find a design for your event, then make it yours with your names, date and venue.",
};
const together = {
  title: (
    <>
      All your events, <em>one video</em>
    </>
  ),
  line: "The haldi, the engagement, the wedding and the reception, in one invitation. Your guests get a single video.",
};
const begin = {
  title: (
    <>
      Choose a design <em>to begin</em>
    </>
  ),
  line: "Pick the one you like. Your names and events come next.",
};
const change = {
  title: (
    <>
      Choose another <em>design</em>
    </>
  ),
  line: "Everything you have filled in is kept.",
};
/** What the page says to someone on the way to Create. The addresses are in components/create/steps.ts. */
const headings: Record<string, typeof usual> = { begin, change, again: { ...begin, line: "We could not find the template in that link. Please choose one here." } };

/** The heading of the Templates page. `to` is the part of the address that says why someone came. */
export const Top = ({ to, several }: { to: string | null; several?: boolean }) => {
  const { title, line } = headings[to ?? ""] ?? (several ? together : usual);
  return (
    <div className="top top-all">
      <div>
        <h1 className="display">{title}</h1>
        <p>{line}</p>
      </div>
      {to && to in headings && <Earlier changing={to === "change"} />}
    </div>
  );
};

/** The design chosen earlier in this tab, with the way back to it. */
function Earlier({ changing }: { changing: boolean }) {
  const draft = useDraft();
  const t = templateOf(draft.template);
  if (!t || !(changing || begun(draft))) return null;
  return (
    <div className="design">
      <Reel key={t.slug} template={t} kind="thumb" />
      <p>
        <strong className="display">{t.name}</strong>
        <Link href={addressOf(t.slug)} className="text-link">
          {changing ? "Keep this design" : "Continue your invitation"}
        </Link>
      </p>
    </div>
  );
}
