/**
 * The bird beside "Nyota". To change it, put an image in public/brand/ and
 * point `logo` at it. SVG, or PNG with a transparent background; any shape
 * fits, because the image is scaled into a fixed space.
 *
 *   "/brand/logo-new.svg"       the new dove
 *   "/brand/logo-original.png"  the previous dove, cut from the screenshot
 *
 * The browser-tab icon (app/icon.svg) and the share image
 * (app/opengraph-image.png) are separate files.
 */
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;

export const brand = {
  name: "Nyota",
  logo: "/brand/logo-new.svg",
  /**
   * The live address, for link previews on WhatsApp and for the sitemap. Set SITE_URL where the website is hosted,
   * for example https://www.example.com. On Vercel it works without it, with the address Vercel gives.
   */
  siteUrl: SITE_URL || (VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};
