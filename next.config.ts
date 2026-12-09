import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Pages check for public/resume/resume.pdf at request time (pages rendered on
  // demand, e.g. a project added in /admin). Serverless functions on Vercel
  // don't include public/ by default, so trace the resume folder into them.
  outputFileTracingIncludes: {
    "/**": ["./public/resume/**/*"],
  },
  images: {
    // Decorative stock photography on the Expertise page (owner-supplied design).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  experimental: {
    // The Tailwind bundle is small, so inlining it removes a render-blocking
    // request on first load (Lighthouse estimated 150 to 185 ms on mobile).
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
