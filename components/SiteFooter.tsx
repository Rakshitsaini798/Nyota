import Link from "next/link";
import { brand } from "@/content/brand";
import { Logo } from "./Logo";

const groups = [
  [
    "Explore",
    [
      ["Templates", "/templates"],
      ["Occasions", "/#occasions"],
      ["How it works", "/how-it-works"],
    ],
  ],
  [
    "Help",
    [
      ["FAQ", "/faq"],
      ["Contact", "/contact"],
    ],
  ],
] as const;

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <Logo />
          <p>Video invitations for weddings and celebrations.</p>
        </div>
        <nav aria-label="Footer">
          {groups.map(([name, links]) => (
            <div key={name}>
              <p id={`footer-${name}`}>{name}</p>
              <ul role="list" aria-labelledby={`footer-${name}`}>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="press">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="footer-end">© 2026 {brand.name}</p>
    </footer>
  );
}
