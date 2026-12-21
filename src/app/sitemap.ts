import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getTrips } from "@/lib/trips";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const trips = await getTrips();

  return [
    {
      url: siteConfig.url,
      lastModified: "2026-12-21",
      changeFrequency: "daily",
      priority: 1,
      images: [
        `${siteConfig.url}/images/sections/hero.webp`,
        `${siteConfig.url}/images/sections/banner.webp`,
        `${siteConfig.url}/images/sections/cta.webp`,
        ...trips.map((trip) => trip.images[0]).filter((src) => /^https?:\/\//i.test(src)),
      ],
    },
  ];
}
