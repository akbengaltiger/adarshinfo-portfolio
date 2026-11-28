import type { MetadataRoute } from "next";

const siteUrl = "https://www.adarshinfo.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}