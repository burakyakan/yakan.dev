import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://yakan.dev",
      lastModified: "2026-12-16",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://yakan.dev/blog",
      lastModified: "2026-12-16",
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}