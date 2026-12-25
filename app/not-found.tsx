import type { Metadata } from "next";
import Link from "next/link";
import { c, pen } from "@/components/art";
import { Envelope } from "@/components/home/Envelope";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Page not found | Nyota", description: "There is no page at this address." };

/** Every wrong address ends here, also a wrong template or occasion (see proxy.ts). */
export default function NotFound() {
  return (
    <div className="shell">
      <main id="main" tabIndex={-1} className="lost outline-none">
        <div>
          <h1 className="display">
            This one <em>came back unopened</em>
          </h1>
          <p>There is no page at this address, but the way back is short.</p>
          <div className="lost-links">
            <Link href="/" className="btn">
              Go to Home
            </Link>
            <Link href="/templates" className="btn btn-line">
              See the templates
            </Link>
          </div>
        </div>
        <Envelope>
          {/* The label with the crossed-out address, and the arrow of the post office */}
          <g transform="translate(330 262) rotate(-7)">
            <rect width="232" height="124" rx="5" fill={c.paper} {...pen} strokeWidth="2.4" />
            <path d="M22 30H120M22 54H146M22 78H98" stroke={c.line} strokeWidth="4" strokeLinecap="round" />
            <path d="M14 86L152 22" stroke={c.deep} strokeWidth="5" strokeLinecap="round" />
            <path d="M206 96V74A20 20 0 0 0 186 54H172M184 40L170 54L184 68" stroke={c.deep} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Envelope>
      </main>
      <SiteFooter />
    </div>
  );
}
