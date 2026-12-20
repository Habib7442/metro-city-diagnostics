import type { NextConfig } from "next";
import { legacyServiceSlugs } from "./lib/legacy-slugs";

// Baseline security headers. A Content-Security-Policy is intentionally not set yet:
// it needs allow-lists for Razorpay checkout, the Google Maps embed and the inline
// JSON-LD scripts, and a wrong policy would break payments.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Renamed service URLs: permanent (308) redirects so search engines move rankings over.
  async redirects() {
    return Object.entries(legacyServiceSlugs).map(([oldSlug, newSlug]) => ({
      source: `/services/${oldSlug}`,
      destination: `/services/${newSlug}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
