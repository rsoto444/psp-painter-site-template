import type { NextConfig } from "next";

// Every page is generated as static HTML at build time. The only server code
// is app/api/lead/route.ts, which forwards the quote form to LEAD_WEBHOOK_URL.
//
// STATIC_EXPORT=1 (used by `npm run handover`) builds a plain-HTML copy in out/
// that can be hosted anywhere. That copy has no form route; see HANDOVER.md.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  output: staticExport ? "export" : undefined,
  poweredByHeader: false,
  reactStrictMode: true,
  // Images are already resized to WebP by scripts/build-images.mjs.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
