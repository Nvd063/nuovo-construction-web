import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Concept detail pages are deliberately noindex until real projects are verified.
  const routes = ["/", "/about", "/projects"];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).href,
  }));
}
