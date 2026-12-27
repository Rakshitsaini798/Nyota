/* eslint-disable @next/next/no-img-element -- small pictures, already cut to size */
import Link from "next/link";
import { useState } from "react";
import { occasions, soon } from "@/content/occasions";

type Props = {
  open: boolean;
  /** The pictures load once the mouse or the keyboard comes near the menu. */
  near: boolean;
  path: string;
  onGo: () => void;
};

/** Opens from "Occasions": the names, and one picture that follows the name that is pointed at. */
export function OccasionsPanel({ open, near, path, onGo }: Props) {
  const here = occasions.find((o) => path === `/occasions/${o.slug}`)?.slug;
  const [picked, setPicked] = useState<string | null>(null);
  // Every time it opens, it starts with the current occasion again, or with the first
  const [was, setWas] = useState(open);
  if (was !== open) {
    setWas(open);
    if (open) setPicked(null);
  }
  const shown = picked ?? here ?? occasions[0].slug;
  return (
    <div id="occasions-panel" className="panel" data-open={open ? "" : undefined}>
      <div className="panel-words">
        <ul role="list">
          {occasions.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/occasions/${o.slug}`}
                aria-current={o.slug === here ? "page" : undefined}
                data-on={o.slug === shown ? "" : undefined}
                onPointerEnter={(e) => e.pointerType !== "touch" && setPicked(o.slug)}
                onFocus={() => setPicked(o.slug)}
                onNavigate={onGo}
              >
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/occasions" className="panel-all" aria-current={path === "/occasions" ? "page" : undefined} onNavigate={onGo}>
          All occasions
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 6H16.5M11.8 1.2L16.6 6L11.8 10.8" />
          </svg>
        </Link>
        <p className="panel-soon">{soon.more}</p>
      </div>
      {/* The same link as the name beside it, for the mouse */}
      <Link href={`/occasions/${shown}`} className="panel-picture" tabIndex={-1} aria-hidden="true" onNavigate={onGo}>
        {near && occasions.map((o) => <img key={o.slug} src={`/occasion-crops/${o.slug}.webp`} width={520} height={584} alt="" data-on={o.slug === shown ? "" : undefined} />)}
      </Link>
    </div>
  );
}
