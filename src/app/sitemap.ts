import type { MetadataRoute } from "next";
import { hotelConfig } from "@/config/hotel";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = hotelConfig.siteUrl;
  const routes = [
    "",
    "/about",
    "/rooms",
    "/facilities",
    "/gallery",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
