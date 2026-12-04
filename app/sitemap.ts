import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** One-page site: the home page is the only URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
