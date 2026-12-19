import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HomeContent from "@/components/home/HomeContent";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

const title = "Architecture, Interior Design & Construction";
const description =
  "NUOVO Construction Services offers A+ construction, architecture, renovation, interior and exterior design, turnkey solutions, and property buying and selling services.";

const base = createMetadata({ title, description, path: "/" });

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{
      url: "/images/hero/hero-villa.webp",
      alt: "NUOVO contemporary architecture concept",
      width: 1536,
      height: 1024,
    }],
  },
  twitter: {
    ...base.twitter,
    card: "summary_large_image",
    images: ["/images/hero/hero-villa.webp"],
  },
};

const homeStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.url}/#webpage`,
  url: `${siteConfig.url}/`,
  name: `${title} | ${siteConfig.name}`,
  description,
  inLanguage: "en-PK",
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  about: { "@id": `${siteConfig.url}/#organization` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <Hero />
      <HomeContent />
    </>
  );
}
