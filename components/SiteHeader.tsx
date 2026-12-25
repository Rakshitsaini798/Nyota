import Link from "next/link";
import { Logo } from "./Logo";

const pages = [
  ["Home", "/"],
  ["Templates", "/templates"],
  ["Occasions", "/#occasions"],
  ["How it works", "/how-it-works"],
] as const;

export function SiteHeader({ current }: { current?: string }) {
  return (
    <>
      <a href="#main" className="skip-link btn">
        Skip to content
      </a>
      <header className="relative z-20 border-b border-line bg-white">
        <div className="wrap flex h-16 items-center sm:h-[76px]">
          <Link href="/" aria-label="Nyota, home" className="press flex min-h-11 items-center">
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-8 hidden gap-[5px] text-[14px] font-semibold text-slate lg:flex">
            {pages.map(([name, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={href === current ? "page" : undefined}
                className="nav-link press relative flex h-[33px] items-center rounded-full px-[14.5px] before:absolute before:inset-x-0 before:-inset-y-1.5"
              >
                {name}
              </Link>
            ))}
          </nav>
          <Link href="/create" className="btn ml-auto">
            Create your video
          </Link>
        </div>
      </header>
    </>
  );
}
