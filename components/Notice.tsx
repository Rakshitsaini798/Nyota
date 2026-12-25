import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

/** A simple branded page with one message, for pages still to be built and for wrong addresses. */
export function Notice({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="shell">
      <main id="main" tabIndex={-1} className="notice outline-none">
        <h1 className="display">{title}</h1>
        <p>{children}</p>
        <Link href="/" className="btn btn-line">
          Back to the homepage
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
