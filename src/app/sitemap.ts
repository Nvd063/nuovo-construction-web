import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/projects", "/contact"];
  return routes.map(route => ({ url: new URL(route, siteConfig.url).href }));
}
