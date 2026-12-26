import type { MetadataRoute } from "next";
import { calculators } from "@/lib/calculators";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: now,
      priority: p === "" ? 1 : 0.5,
    })),
    ...calculators
      .filter((c) => c.live)
      .map((c) => ({
        url: `${SITE_URL}/${c.slug}`,
        lastModified: now,
        priority: 0.9,
      })),
  ];
}
