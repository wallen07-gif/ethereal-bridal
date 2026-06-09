import type { MetadataRoute } from "next";
import { BLOG } from "@/data/blog";

const BASE = "https://ethereal-bridal.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`,         lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/gallery`,  lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/about`,    lastModified: now, changeFrequency: "yearly",  priority: 0.6 },
    { url: `${BASE}/blog`,     lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: `${BASE}/shop`,     lastModified: now, changeFrequency: "weekly",  priority: 0.6 },
    { url: `${BASE}/book`,     lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/contact`,  lastModified: now, changeFrequency: "yearly",  priority: 0.6 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogRoutes];
}
