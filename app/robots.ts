import type { MetadataRoute } from "next";
import { config, siteUrl } from "@/lib/site";

// Static file, also when exported to plain HTML.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (config.flags.demoMode) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
