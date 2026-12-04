/* set NEXT_PUBLIC_SITE_URL on deploy (vercel is automatic) */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "NITRO";
export const siteTitle = "NITRO — Energy Drink";
export const siteDescription =
  "NITRO energy drink. Zero sugar, high intensity. Pick your flavour: Green, Red, Sky, Eng and more.";
