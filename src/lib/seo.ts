import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: SEOProps): Metadata {
  const canonical = new URL(path, siteConfig.url).href;

  const fullTitle = `${title} | ${siteConfig.name}`;

  const isIndexable =
    !noIndex &&
    process.env.NODE_ENV === "production" &&
    !siteConfig.url.includes("localhost");

  return {
    title,
    description,

    alternates: {
      canonical,
    },

    robots: {
      index: isIndexable,
      follow: isIndexable,
      googleBot: {
        index: isIndexable,
        follow: isIndexable,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.legalName,
      title: fullTitle,
      description,
      url: canonical,
      ...(image
        ? {
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: fullTitle,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}