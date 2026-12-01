import type { MetadataRoute } from "next";
import { softwares } from "../data/softwares";

const SITE_URL = "https://logiciels-ma.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/comparatif`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const softwareRoutes: MetadataRoute.Sitemap = softwares.map((soft) => ({
    url: `${SITE_URL}/logiciel/${soft.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...softwareRoutes];
}