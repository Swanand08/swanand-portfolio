export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow:
        process.env.VERCEL_ENV === "production" ? ["/admin", "/api/"] : "/",
    },
    sitemap: (process.env.SITE_URL || "http://localhost:3000") + "/sitemap.xml",
  };
}
