import Link from "next/link";
import { brand } from "@/content/brand";

const pages = [
  ["Templates", "/templates"],
  ["How it works", "/how-it-works"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
] as const;

export function SiteFooter() {
  return (
    <footer className="footer">
      <nav aria-label="Footer">
        {pages.map(([name, href]) => (
          <Link key={href} href={href} className="press">
            {name}
          </Link>
        ))}
      </nav>
      <p>© 2026 {brand.name}</p>
    </footer>
  );
}
