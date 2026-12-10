import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: "2026-12-10",
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/images/hero.jpg`,
        `${SITE_URL}/images/alarma-activada-dip.jpg`,
      ],
    },
  ];
}
