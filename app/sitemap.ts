import type { MetadataRoute } from "next";
import { siteUrl, servicePages } from "@/lib/site";

// Thank You and 404 are left out on purpose.
// Static file, also when exported to plain HTML.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...servicePages.map((s) => `/${s.slug}`), "/gallery", "/about", "/contact", "/privacy-policy"];
  return paths.map((p) => ({
    url: p === "/" ? siteUrl : `${siteUrl}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/contact" ? 0.9 : p === "/privacy-policy" ? 0.2 : 0.8,
  }));
}
