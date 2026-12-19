import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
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

export default function HomePage() {
  return (
    <>
      <Hero />
      <div id="home-content" />
    </>
  );
}
