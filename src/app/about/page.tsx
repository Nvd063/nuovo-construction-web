import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  HardHat,
  Layers3,
  MessagesSquare,
} from "lucide-react";

import AboutMotion from "@/components/about/AboutMotion";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

import "./about.css";

const title = "Mubeen Mughal – Owner & About Studio";

const description =
  "Meet Mubeen Mughal, owner of NUOVO Construction Services, offering A+ construction, architectural design, renovation, interior and exterior designing, property buying and selling, and turnkey solutions.";

const base = createMetadata({ title, description, path: "/about" });

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [
      {
        url: "/images/about/studio-architecture.webp",
        width: 1440,
        height: 960,
        alt: "Contemporary architecture concept for NUOVO",
      },
    ],
  },
  twitter: {
    ...base.twitter,
    card: "summary_large_image",
    images: ["/images/about/studio-architecture.webp"],
  },
};

const pageUrl = `${siteConfig.url}/about`;

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${title} | ${siteConfig.name}`,
      description,
      inLanguage: "en-PK",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: { "@id": `${siteConfig.url}/#organization` },
      mentions: {
        "@type": "Person",
        "@id": `${siteConfig.url}/about#owner`,
        name: "Mubeen Mughal",
        jobTitle: "Owner",
        url: `${siteConfig.url}/about`,
        image: `${siteConfig.url}/images/about/mubeen-mughal.webp`,
        worksFor: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Studio",
          item: pageUrl,
        },
      ],
    },
  ],
};

const steps = [
  {
    title: "Discover",
    text: "Discuss the space, priorities, budget and the way you want to use it.",
    icon: MessagesSquare,
  },
  {
    title: "Design",
    text: "Consider layouts, proportions, material choices and the desired atmosphere.",
    icon: Compass,
  },
  {
    title: "Build",
    text: "Coordinate the construction or renovation work agreed for the project.",
    icon: HardHat,
  },
  {
    title: "Refine",
    text: "Bring together the finishes, interior details and final project requirements.",
    icon: Layers3,
  },
];

export default function AboutPage() {
  return (
    <AboutMotion>
      <JsonLd data={aboutStructuredData} />

      <section className="nuovo-about-hero" aria-labelledby="about-title">
        <div className="nuovo-about-hero-image">
          <Image
            src="/images/about/studio-architecture.webp"
            alt="Concept of a contemporary architectural courtyard with travertine walls, timber screens and warm light"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="nuovo-about-hero-shade" aria-hidden="true" />
        <div className="nuovo-about-shell nuovo-about-hero-inner">
          <nav className="nuovo-about-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Studio</span>
          </nav>

          <div className="nuovo-about-hero-copy">
            <p className="nuovo-about-kicker">NUOVO Construction Services</p>
            <h1 id="about-title">
              Shaping spaces.
              <br />
              <em>Building with purpose.</em>
            </h1>
            <p className="nuovo-about-hero-description">
              Architecture, design and construction brought together by a
              thoughtful vision for every space.
            </p>
            <a href="#about-studio" className="nuovo-about-explore">
              Discover our studio <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <p className="nuovo-about-hero-caption">
            Architectural concept visualization
          </p>
        </div>
      </section>

      <section
        className="nuovo-about-studio"
        id="about-studio"
        aria-labelledby="studio-title"
      >
        <div className="nuovo-about-shell nuovo-about-studio-grid">
          <div className="nuovo-about-studio-copy" data-about-reveal>
            <p className="nuovo-about-kicker">About the studio</p>
            <h2 className="nuovo-about-heading" id="studio-title">
              Designed around
              <br />
              <em>the way you live.</em>
            </h2>
            <p>
              NUOVO Construction Services brings A+ Constructions Services,
              architectural design, renovation and interior &amp; exterior
              designing together. We also offer property buying and selling
              services and turnkey solutions.
            </p>
            <p>
              Our approach is to consider how a space functions, how its
              materials work together and how each detail contributes to the
              overall experience.
            </p>
            <div className="nuovo-about-owner">
              <div>
                <h3>{siteConfig.owner}</h3>
                <p>Owner — NUOVO Construction Services</p>
              </div>
              <Link
                href="/contact"
                aria-label="Contact NUOVO Construction Services"
                className="nuovo-about-owner-link"
              >
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="nuovo-about-materials" data-about-reveal>
            <div className="nuovo-about-materials-image nuovo-owner-photo">
              <Image
                src="/images/about/mubeen-mughal.webp"
                alt="Mubeen Mughal, Owner of NUOVO Construction Services"
                fill
                sizes="(max-width: 767px) 100vw, 45vw"
                quality={85}
              />
            </div>

            <figcaption>
              Mubeen Mughal — Owner, NUOVO Construction Services
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nuovo-about-process" aria-labelledby="process-title">
        <div className="nuovo-about-shell">
          <div className="nuovo-about-process-heading" data-about-reveal>
            <div>
              <p className="nuovo-about-kicker">Our design approach</p>
              <h2 id="process-title" className="nuovo-about-heading">
                Every detail <em>has a purpose.</em>
              </h2>
            </div>
            <p>
              A considered path from your initial ideas to the agreed project
              requirements.
            </p>
          </div>
          <ol className="nuovo-about-steps">
            {steps.map(({ title: stepTitle, text, icon: Icon }) => (
              <li className="nuovo-about-step" key={stepTitle}>
                <Icon size={30} strokeWidth={1.3} aria-hidden="true" />
                <h3>{stepTitle}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* <section className="nuovo-about-cta" aria-labelledby="about-cta-title">
        <div className="nuovo-about-shell nuovo-about-cta-inner" data-about-reveal>
          <h2 id="about-cta-title" className="nuovo-about-heading">
            Let&apos;s create <em>something meaningful.</em>
          </h2>
          <Link href="/contact" className="nuovo-about-cta-button">
            Start a Project <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section> */}
    </AboutMotion>
  );
}
