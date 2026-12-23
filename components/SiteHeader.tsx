import { Logo } from "./Logo";

const navItem =
  "press relative flex h-[33px] items-center rounded-full px-[14.5px] text-[14px] font-semibold before:absolute before:inset-x-0 before:-inset-y-1.5";

/**
 * On phones the nav drops out: the logo already goes to the top and the
 * button goes to the templates, so nothing is lost.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center sm:h-[76px]">
        <a href="#top" aria-label="Nyota, home" className="flex min-h-11 items-center">
          <Logo />
        </a>
        <nav aria-label="Main" className="ml-8 hidden gap-[5px] sm:flex">
          <a href="#top" aria-current="page" className={`${navItem} bg-sand text-ink`}>
            Home
          </a>
          <a href="#templates" className={`${navItem} text-slate`}>
            Templates
          </a>
        </nav>
        <a href="#templates" className="btn btn-primary ml-auto">
          Create your video
        </a>
      </div>
    </header>
  );
}
