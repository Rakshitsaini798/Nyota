import type { ReactNode } from "react";
import { Rise } from "./Rise";
import { SiteFooter } from "./SiteFooter";
import "./pages.css";

/** The inner pages: their content, the footer, and the light movement on scroll. The header is in app/layout.tsx. */
export const PageShell = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className="shell">
    <main id="main" tabIndex={-1} className={`page outline-none ${className}`}>
      {children}
    </main>
    <SiteFooter />
    <Rise />
  </div>
);
