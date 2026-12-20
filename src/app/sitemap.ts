import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { isSiteIndexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteIndexable) return [];
  const routes = ["/", "/about", "/projects", "/contact",
    ...services.map(service => `/services/${service.slug}`)];
  return routes.map(route => ({ url: new URL(route, siteConfig.url).href }));
}
