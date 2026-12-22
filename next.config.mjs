export default {
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingIncludes: { "/media/*": ["./media/*"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "X-Frame-Options": "DENY",
          "Content-Security-Policy":
            "default-src 'self'; img-src 'self' data: blob:; script-src 'self' 'unsafe-inline'" +
            (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") +
            "; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
          ...(process.env.VERCEL_ENV === "production"
            ? {}
            : { "X-Robots-Tag": "noindex" }),
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
