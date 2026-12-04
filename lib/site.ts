/**
 * Public URL of the site, used for SEO (Open Graph, sitemap, robots).
 * Set NEXT_PUBLIC_SITE_URL when deploying; on Vercel the production
 * domain is picked up automatically.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "NITRO";
export const siteTitle = "NITRO — Energy Drink";
export const siteDescription =
  "NITRO energy drink. Zero sugar, high intensity. Pick your flavour: Green, Red, Sky, Eng and more.";
