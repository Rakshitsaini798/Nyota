import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "../Logo";
import { HeaderMenus, HeaderMenusHere } from "./HeaderMenus";
import { SkipLink } from "./SkipLink";
import "./header.css";

/**
 * The header of the whole website. It is part of app/layout.tsx, so it stays in place
 * while the page below it changes, and the highlight in the menu can travel from one page to the next.
 */
export const SiteHeader = () => (
  <>
    <SkipLink />
    <header className="head">
      <Link href="/" aria-label="Nyota, home" className="head-logo press">
        <Logo />
      </Link>
      {/* Every known page has its own menu made in advance. The stand-in is for addresses that are not known yet */}
      <Suspense fallback={<HeaderMenus path="" />}>
        <HeaderMenusHere />
      </Suspense>
    </header>
  </>
);
