import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/en`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // La página legal está en noindex temporal hasta la revisión del abogado.
    // Al aprobarla, añadir /legal y /en/legal con priority 0.4.
  ];
}
