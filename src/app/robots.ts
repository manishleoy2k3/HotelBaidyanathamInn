import type { MetadataRoute } from "next";
import { hotelConfig } from "@/config/hotel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${hotelConfig.siteUrl}/sitemap.xml`,
  };
}
