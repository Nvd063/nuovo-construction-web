import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import { createMetadata } from "@/lib/seo";
import { emailLink, whatsappLink } from "@/lib/contact-links";

import "./contact.css";

const title = "Contact & Start a Project";
const description = "Contact NUOVO Construction Services to discuss A+ Constructions Services, architecture, renovation, interior and exterior design, turnkey solutions, or property inquiries.";
const base = createMetadata({ title, description, path: "/contact" });
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: "/images/hero/hero-villa.webp", width: 1536, height: 1024, alt: "NUOVO architectural concept visualization" }] },
  twitter: { ...base.twitter, card: "summary_large_image", images: ["/images/hero/hero-villa.webp"] },
};
const pageUrl = `${siteConfig.url}/contact`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl, name: `${title} | ${siteConfig.name}`, description,
      inLanguage: "en-PK",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: { "@id": `${siteConfig.url}/#organization` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: pageUrl },
      ],
    },
    {
      "@type": "GeneralContractor",
      "@id": `${siteConfig.url}/#organization`,
      name: contactConfig.company,
      email: contactConfig.email,
      telephone: contactConfig.phoneInternational,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "project inquiries",
        email: contactConfig.email,
        telephone: contactConfig.phoneInternational,
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="nuovo-contact-page">
      <JsonLd data={structuredData} />
      <section className="nuovo-contact-top" aria-labelledby="contact-title">
        <div className="nuovo-contact-shell">
          <nav className="nuovo-contact-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span>
          </nav>
          <p className="nuovo-contact-eyebrow">Start a project</p>
          <h1 id="contact-title">Let&apos;s bring <em>your vision to life.</em></h1>
          <p className="nuovo-contact-lead">Share your ideas with NUOVO. We would love to discuss your space and your project requirements.</p>
          <div className="nuovo-contact-hero-links">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
            <a href={emailLink()}><Mail size={17} aria-hidden="true" /> Email</a>
          </div>
        </div>
      </section>
      <section className="nuovo-contact-content" aria-label="Project inquiry and contact details">
        <div className="nuovo-contact-shell nuovo-contact-grid">
          <aside className="nuovo-contact-details" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title">Get in touch.</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="nuovo-contact-entry">
              <MessageCircle size={22} aria-hidden="true" />
              <span><strong>WhatsApp</strong><span>{contactConfig.phoneDisplay}</span></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={emailLink()} className="nuovo-contact-entry">
              <Mail size={22} aria-hidden="true" />
              <span><strong>Email</strong><span>{contactConfig.email}</span></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={`tel:${contactConfig.phoneInternational}`} className="nuovo-contact-entry">
              <Phone size={22} aria-hidden="true" />
              <span><strong>Call</strong><span>{contactConfig.phoneDisplay}</span></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <figure className="nuovo-contact-figure">
              <div><Image src="/images/contact/contact-studio.webp" alt="Architectural entrance concept with travertine seating, walnut panels and warm sunlight" fill sizes="(max-width: 800px) calc(100vw - 40px), 365px" /></div>
              <figcaption>Architectural design concept</figcaption>
            </figure>
          </aside>
          <Suspense fallback={<div className="nuovo-contact-form-wrap" role="status">Loading project form…</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
