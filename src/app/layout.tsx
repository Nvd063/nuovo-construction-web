import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";

import { siteConfig } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import SmoothScroll from "@/components/providers/SmoothScroll";

import Header from "@/components/layout/Header";
import Preloader from "@/components/animations/Preloader";

import { Suspense } from "react";
import ContactDock from "@/components/contact/ContactDock";
import "./globals.css";
import Footer from "@/components/layout/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const isIndexable =
  process.env.NODE_ENV === "production" &&
  !siteConfig.url.includes("localhost");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default:
      "NUOVO Construction Services | Architecture, Interior & Construction",
    template: "%s | NUOVO",
  },

  description: siteConfig.description,

  applicationName: siteConfig.legalName,

  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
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
    title: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
  },

  twitter: {
    card: "summary",
    title: siteConfig.legalName,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00271f",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GeneralContractor",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      telephone: siteConfig.phone.international,
      areaServed: {
        "@type": "Country",
        name: siteConfig.country,
      },
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/brand/nuovo-logo.webp`,
        width: 535,
        height: 122,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Construction and Design Services",
        itemListElement: siteConfig.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.legalName,
      url: siteConfig.url,
      inLanguage: "en-PK",
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <JsonLd data={structuredData} />

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Preloader />

        <SmoothScroll>
          <Header />
          <Suspense fallback={null}>
            <ContactDock />
          </Suspense>
          <main id="main-content">{children}</main>
        </SmoothScroll>
      </body>
      <main id="main-content">{children}</main>

      <Footer />

      <Suspense fallback={null}>
        <ContactDock />
      </Suspense>
    </html>
  );
}
