"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useState } from "react";
import { begun, useDraft } from "@/components/create/draft";
import { addressOf } from "@/components/create/steps";
import { useSent } from "@/components/useSent";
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
/** What the page says, by the reason why someone came. The addresses are in components/create/steps.ts. */
const headings = { usual, all: together, begin, change, again: { ...begin, line: "We could not find the template in that link. Please choose one here." } };
type Reason = keyof typeof headings;
const onTheWay = ["begin", "change", "again"];

const look = `{const q=new URLSearchParams(location.search),to=q.get('to');document.currentScript.parentElement.dataset.show=${JSON.stringify(onTheWay)}.includes(to)?to:q.get('events')=='all'?'all':'usual'}`;

/**
 * The heading of the Templates page. All of them are in the page as it is sent, and the address says at once which one
 * is seen. That one stays when the rest of the page is ready, and the others are taken out.
 */
export function Top() {
  const sent = useSent();
  const [reason, setReason] = useState<Reason | null>(null);
  return (
    <div className="tops" data-show={reason ?? "usual"} suppressHydrationWarning>
      {sent && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: look }} />}
      {(Object.keys(headings) as Reason[])
        .filter((id) => !reason || id === reason)
        .map((id) => (
          <div key={id} className="top top-all" data-part={id}>
            <div>
              <h1 className="display">{headings[id].title}</h1>
              <p>{headings[id].line}</p>
            </div>
            {id === reason && onTheWay.includes(id) && <Earlier changing={id === "change"} />}
          </div>
        ))}
      <Suspense>
        <Asked tell={setReason} />
      </Suspense>
    </div>
  );
}

/** Passes on what the address says. */
function Asked({ tell }: { tell: (reason: Reason) => void }) {
  const params = useSearchParams();
  const to = params.get("to") ?? "";
  const reason = (onTheWay.includes(to) ? to : params.get("events") === "all" ? "all" : "usual") as Reason;
  useLayoutEffect(() => tell(reason), [tell, reason]);
  return null;
}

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
