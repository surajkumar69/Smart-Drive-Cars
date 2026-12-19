import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BUSINESS.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
