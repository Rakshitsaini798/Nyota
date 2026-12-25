import type { ReactNode } from "react";
import { Rise } from "./Rise";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import "./pages.css";

/** Every page except the homepage: the shared header and footer around its content. */
export const PageShell = ({ current, className = "", children }: { current: string; className?: string; children: ReactNode }) => (
  <>
    <SiteHeader current={current} />
    <main id="main" tabIndex={-1} className={`page outline-none ${className}`}>
      {children}
    </main>
    <SiteFooter />
    <Rise />
  </>
);
