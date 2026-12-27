import Link from "next/link";
import { Suspense } from "react";
import { Create } from "@/components/create/Create";
import { Wait } from "@/components/create/Wait";
import "@/components/pages.css";
import "@/components/create/create.css";
import "@/components/create/details.css";
import "@/components/create/portraits.css";
import "@/components/create/events.css";
import { brand } from "@/content/brand";
import { meta } from "@/content/meta";

export const metadata = meta("/create", "Create your invitation video", "Add your names, date, venue and photos in English, Hindi or Marathi, and see them on a sample invitation.");

const links = [
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
  ["Terms", "/terms"],
  ["Privacy", "/privacy"],
  ["Refunds", "/refunds"],
] as const;

export default function Page() {
  return (
    <div className="shell">
      <main id="main" tabIndex={-1} className="page studio outline-none">
        {/* What is shown depends on the address and on what this tab remembers, so the rest appears once both are read */}
        <Suspense fallback={<Wait />}>
          <Create />
        </Suspense>
      </main>
      <footer className="slim">
        <p>© 2026 {brand.name}</p>
        <ul role="list">
          {links.map(([name, href]) => (
            <li key={href}>
              <Link href={href}>{name}</Link>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
