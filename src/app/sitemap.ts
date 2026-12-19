import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Include only pages that have been implemented.
  const routes = ["/", "/about"];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).href,
  }));
}
