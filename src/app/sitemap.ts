import type { MetadataRoute } from "next";
import { SITE_URL, pageSeo } from "@/content/seo";

/** Served at /sitemap.xml — one entry per route, derived from the page SEO config. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return Object.values(pageSeo).map(({ path }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
