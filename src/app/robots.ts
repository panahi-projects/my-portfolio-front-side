import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/seo";

/** Served at /robots.txt — lets crawlers index everything and points to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
