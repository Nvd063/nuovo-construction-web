import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectsMotion from "@/components/projects/ProjectsMotion";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { projectConcepts } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

import "./projects.css";

const title = "Architecture & Interior Design Portfolio";
const description = "Explore NUOVO's architectural, interior, renovation and exterior design concept gallery for contemporary residential spaces.";
const base = createMetadata({ title, description, path: "/projects" });

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{
      url: projectConcepts[0].image,
      width: 1440,
      height: 960,
      alt: projectConcepts[0].alt,
    }],
  },
  twitter: {
    ...base.twitter,
    card: "summary_large_image",
    images: [projectConcepts[0].image],
  },
};

const pageUrl = `${siteConfig.url}/projects`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${title} | ${siteConfig.name}`,
      description,
      inLanguage: "en-PK",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": `${siteConfig.url}/#organization` },
      mainEntity: { "@id": `${pageUrl}#concepts` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#concepts`,
      name: "Architectural design concepts",
      itemListElement: projectConcepts.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${pageUrl}/${project.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: pageUrl },
      ],
    },
  ],
};

export default function ProjectsPage() {
  return (
    <ProjectsMotion>
      <JsonLd data={structuredData} />
      <section className="nuovo-project-intro" aria-labelledby="projects-title">
        <div className="nuovo-project-shell">
          <nav className="nuovo-project-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Projects</span>
          </nav>
          <div className="nuovo-project-intro-grid" data-project-reveal>
            <div>
              <p className="nuovo-project-kicker">NUOVO Portfolio</p>
              <h1 id="projects-title">Spaces in<br /><em>imagination.</em></h1>
            </div>
            <div className="nuovo-project-intro-copy">
              <p>Explore architectural and interior design ideas, considered through form, materials, light and the way we live.</p>
              <p className="nuovo-project-disclosure">The following visualizations are AI-generated design concepts, not completed NUOVO projects.</p>
            </div>
          </div>
        </div>
      </section>
      <ProjectGallery />
      <section className="nuovo-project-cta" aria-labelledby="project-cta-title">
        <div className="nuovo-project-shell nuovo-project-cta-inner" data-project-reveal>
          <h2 id="project-cta-title">What do you <em>envision?</em></h2>
          <Link href="/contact" className="nuovo-project-button">Start a Project <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </ProjectsMotion>
  );
}
