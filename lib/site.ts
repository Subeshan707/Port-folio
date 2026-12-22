// Canonical site URL, used for metadata, the sitemap and social previews.
// Order: explicit override → Vercel's production domain (set automatically on Vercel) → local dev.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
