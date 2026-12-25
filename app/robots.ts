import type { MetadataRoute } from "next";
import { brand } from "@/content/brand";

/** Unfinished pages are not listed here: Google has to open them to read that it must leave them out (see content/ready.ts). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", brand.siteUrl).href };
}
