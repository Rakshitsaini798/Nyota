import type { MetadataRoute } from "next";
import { brand } from "@/content/brand";
import { readyPages } from "@/content/ready";

export default function sitemap(): MetadataRoute.Sitemap {
  return readyPages.map((path) => ({ url: new URL(path, brand.siteUrl).href }));
}
