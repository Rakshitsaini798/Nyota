import Link from "next/link";
import { addressOf } from "@/components/create/steps";
import { languageNames } from "@/content/languages";
import { occasionOf } from "@/content/occasions";
import { priceOf, type Template } from "@/content/templates";
import { Reel } from "./Reel";

type Props = {
  t: Template;
  /** Comes up as the page is scrolled. */
  rise?: boolean;
  /** The page is about one occasion, so its name is not repeated. */
  only?: boolean;
  /** Opens the video, large. Without it the whole card is one link to the template's page. */
  watch?: () => void;
};

/** One design: its video, and its name and languages below. Rise.tsx may already have marked it when React takes the page over, hence suppressHydrationWarning. */
export const Card = ({ t, rise, only, watch }: Props) => (
  <li className="card" data-whole={watch ? undefined : ""} data-rise={rise ? "" : undefined} suppressHydrationWarning>
    <div className="card-frame" data-plays="">
      <Reel template={t} kind="card" />
      {watch && (
        // The whole frame opens the video. Its button is the small play icon in the corner, and opens up on hover
        <button type="button" className="card-watch" aria-haspopup="dialog" onClick={watch}>
          <span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M6 3.6L14.4 9L6 14.4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
            Watch
          </span>
          <span className="sr-only"> {t.name}</span>
        </button>
      )}
    </div>
    <div className="card-words">
      <h3 className="display">
        <Link href={`/templates/${t.slug}`}>{t.name}</Link>
      </h3>
      {!only && <p>{occasionOf(t.occasion).name}</p>}
      <p>{languageNames(t.languages)}</p>
      {priceOf(t) && <p className="card-price">{priceOf(t)}</p>}
      {watch && (
        <Link href={addressOf(t.slug)} className="card-use">
          Use this template<span className="sr-only">, {t.name}</span>
        </Link>
      )}
    </div>
  </li>
);
