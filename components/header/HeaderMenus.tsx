"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { isCurrent } from "./pages";
import { MainMenu } from "./MainMenu";
import { PhoneMenu } from "./PhoneMenu";

/** The menus, for the page that is open now. */
export function HeaderMenusHere() {
  // Taken from the page itself, not from the address: a page still to be built is served from
  // app/coming-soon, and a wrong address under /templates belongs to no option at all
  const path = useSelectedLayoutSegments()
    .filter((part) => part !== "coming-soon" && !part.startsWith("("))
    .join("/");
  return <HeaderMenus path={`/${path}`} />;
}

export const HeaderMenus = ({ path }: { path: string }) => (
  <>
    <MainMenu path={path} />
    <Link href="/create" aria-current={isCurrent("/create", path)} className="btn head-create">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="var(--color-gold)" />
        <path d="M8 6.4L13.4 10L8 13.6Z" fill="var(--color-plum)" stroke="var(--color-plum)" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      Create your video
    </Link>
    <PhoneMenu path={path} />
  </>
);
