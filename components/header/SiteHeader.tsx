import { HeaderHere } from "./Header";
import { SkipLink } from "./SkipLink";
import "./header.css";

/**
 * The header of the whole website. It is part of app/layout.tsx, so it stays in place
 * while the page below it changes, and everything in it can move smoothly from one page to the next.
 */
export const SiteHeader = () => (
  <>
    <SkipLink />
    <HeaderHere />
  </>
);
