import { read } from "@/lib/store";
import { pathFor } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  return [
    ...new Set([
      "/",
      "/contact",
      "/recruiter",
      "/projects",
      "/engineering",
      ...(await read()).filter((e) => e.section !== "media").map(pathFor),
    ]),
  ].map((path) => ({
    url: (process.env.SITE_URL || "http://localhost:3000") + path,
  }));
}
