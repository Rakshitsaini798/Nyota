import { Sprig } from "@/components/Botanical";
import { Logo } from "@/components/Logo";

const links = [
  ["Templates", "#templates"],
  ["How it works", "#how-it-works"],
  ["Questions", "#questions"],
];

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-blush to-blush-light">
      <div className="wrap grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative hidden lg:block">
          <Sprig className="absolute top-1/2 left-0 w-[420px] max-w-full -translate-y-1/2" />
        </div>
        <div className="relative py-24 sm:py-32">
          <h2 className="display max-w-[13ch] text-[clamp(2.25rem,1.5rem+3.4vw,4rem)] leading-[1.06]">
            Let’s make your invitation
          </h2>
          <a href="#templates" className="btn btn-primary btn-lg mt-9">
            Create your video
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" aria-label="Nyota, back to top" className="flex min-h-11 items-center self-start">
          <Logo />
        </a>
        <nav aria-label="Footer" className="-ml-2 flex flex-wrap gap-x-4 sm:ml-0">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="footer-link">
              {label}
            </a>
          ))}
        </nav>
        <p className="text-[14px]">© 2026 Nyota</p>
      </div>
    </footer>
  );
}
