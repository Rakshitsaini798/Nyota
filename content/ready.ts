import { details } from "./details";
import { occasions } from "./occasions";
import { templates } from "./templates";

const real = (list: typeof templates) => list.some((t) => !t.placeholder);

/**
 * Every page of the website, and whether Google may show it. Pages with placeholders, drafts or
 * missing details stay out by themselves, and join the sitemap as soon as they are finished.
 */
const pages: Record<string, boolean> = {
  "/": true,
  "/templates": real(templates),
  ...Object.fromEntries(templates.map((t) => [`/templates/${t.slug}`, !t.placeholder])),
  "/occasions": true,
  ...Object.fromEntries(occasions.map((o) => [`/occasions/${o.slug}`, real(templates.filter((t) => t.occasion === o.slug))])),
  // Without a template in the address, it leads to the templates
  "/create": false,
  "/how-it-works": true,
  "/faq": !!(details.deliveryTime && details.freeChanges && details.refundRule),
  "/contact": !!(details.whatsapp || details.email),
  "/terms": details.legalReviewed,
  "/privacy": details.legalReviewed,
  "/refunds": details.legalReviewed,
};

export const isReady = (path: string) => pages[path] ?? false;
export const readyPages = Object.keys(pages).filter(isReady);
