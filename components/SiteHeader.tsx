import Link from "next/link";
import { Logo } from "./Logo";
import { OccasionsMenu } from "./OccasionsMenu";
import { PhoneMenu } from "./PhoneMenu";
import { SkipLink } from "./SkipLink";

const pages = [
  ["Home", "/"],
  ["Templates", "/templates"],
  ["Occasions", "/occasions"],
  ["How it works", "/how-it-works"],
] as const;

/** "page" for the page itself, "true" for the part of the site it belongs to. */
export const isCurrent = (href: string, current = "") => (href === current ? "page" : current.startsWith(`${href}/`) ? "true" : undefined);

const item = "nav-link press relative flex h-[33px] items-center rounded-full px-[14.5px] before:absolute before:inset-x-0 before:-inset-y-1.5";

export function SiteHeader({ current }: { current?: string }) {
  return (
    <>
      <SkipLink />
      <header className="relative z-20 border-b border-line bg-white">
        <div className="wrap flex h-16 items-center sm:h-[76px]">
          <Link href="/" aria-label="Nyota, home" className="press flex min-h-11 items-center">
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-8 hidden gap-[5px] text-[14px] font-semibold text-slate lg:flex">
            {pages.map(([name, href]) =>
              name === "Occasions" ? (
                <OccasionsMenu key={href} className={item} current={current} />
              ) : (
                <Link key={href} href={href} aria-current={isCurrent(href, current)} className={item}>
                  {name}
                </Link>
              ),
            )}
          </nav>
          <Link href="/create" aria-current={isCurrent("/create", current)} className="btn ml-auto max-[359px]:hidden">
            Create your video
          </Link>
          <PhoneMenu current={current} />
        </div>
      </header>
    </>
  );
}
