// Public origin of the deployed site, used for canonical URLs, the sitemap,
// robots.txt and social previews. Order of precedence:
//   1. SITE_URL, if set (use this once you have a custom domain)
//   2. Vercel's production domain (VERCEL_PROJECT_PRODUCTION_URL, set
//      automatically on Vercel), so a fresh deploy is correct without setup
//   3. http://localhost:3000 for local development
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.SITE_URL ||
  (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const isSiteUrlConfigured = Boolean(process.env.SITE_URL || vercelProduction);
