import type { Metadata } from "next";
import { brand } from "./brand";
import { isReady } from "./ready";

/** The picture shown when a page is shared. It is app/opengraph-image.png; pages with their own title have to name it again. */
const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${brand.name}: your invitation, made into a film` };

/** One page's title and description, for its tab, for Google and for link previews. Unfinished pages ask Google to leave them out. */
export const meta = (path: string, title: string, description: string): Metadata => ({
  title: `${title} | ${brand.name}`,
  description,
  alternates: { canonical: path },
  robots: isReady(path) ? undefined : { index: false },
  openGraph: { title, description, url: path, siteName: brand.name, locale: "en_IN", type: "website", images: image },
  twitter: { card: "summary_large_image", title, description },
});
