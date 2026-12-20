import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const siteUrl = new URL(siteConfig.url);

export const isSiteIndexable =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true" &&
  siteUrl.protocol === "https:" &&
  siteUrl.hostname === "nuovoconstruction.com" &&
  siteUrl.port === "";

type MetadataOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title, description, path = "/", image, noIndex = false,
}: MetadataOptions): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const index = isSiteIndexable && !noIndex;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index,
      follow: isSiteIndexable,
      googleBot: {
        index,
        follow: isSiteIndexable,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.legalName,
      title,
      description,
      url,
      ...(image ? { images: [{ url: new URL(image, siteConfig.url).href }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [new URL(image, siteConfig.url).href] } : {}),
    },
  };
}
