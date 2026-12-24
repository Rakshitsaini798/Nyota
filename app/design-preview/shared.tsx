import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { occasionInfo } from "@/content/occasions";
import { templates } from "@/content/videos";

export const line = Object.fromEntries(occasionInfo.map((o) => [o.slug, o.line]));
export const byId = Object.fromEntries(templates.map((t) => [t.id, t]));

/** The approved simple header, the same in every version. */
export function Header() {
  return (
    <div className="dp-header">
      <div className="wrap flex h-16 items-center sm:h-[76px]">
        <Logo />
        <div className="ml-8 hidden gap-[5px] text-[14px] font-semibold text-slate lg:flex">
          {["Home", "Templates", "Occasions", "How it works"].map((n, i) => (
            <span key={n} className={`flex h-[33px] items-center rounded-full px-[14.5px] ${i ? "" : "bg-sand text-ink"}`}>
              {n}
            </span>
          ))}
        </div>
        <a href="/create" className="btn dp-header-btn ml-auto">
          Create your video
        </a>
      </div>
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="dp-arrow" width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 6H21M16 1L21 6L16 11" />
    </svg>
  );
}

/** Name and line of an occasion, in document order for screen readers. */
export function Name({ children, line: text, className = "" }: { children: ReactNode; line?: string; className?: string }) {
  return (
    <span className={`dp-name ${className}`}>
      <span className="display dp-word">{children}</span>
      {text && (
        <span className="dp-line">
          {text.slice(0, text.lastIndexOf(" ") + 1)}
          <span className="whitespace-nowrap">
            {text.slice(text.lastIndexOf(" ") + 1)} <Arrow />
          </span>
        </span>
      )}
    </span>
  );
}
