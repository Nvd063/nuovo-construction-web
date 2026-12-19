import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import ProjectsMotion from "@/components/projects/ProjectsMotion";
import ProjectCard from "@/components/projects/ProjectCard";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getProjectConcept, projectConcepts } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

import "../projects.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectConcepts.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const concept = getProjectConcept(slug);
  if (!concept) notFound();

  const title = `${concept.title} | ${concept.category} Concept`;
  // Concept detail pages remain noindex until verified project information is available.
  const description = `${concept.description} AI-generated design visualization, not a completed project.`;
  const base = createMetadata({ title, description, path: `/projects/${concept.slug}`, noIndex: true, });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [{ url: concept.image, width: 1440, height: 960, alt: concept.alt }],
    },
    twitter: { ...base.twitter, card: "summary_large_image", images: [concept.image] },
  };
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const concept = getProjectConcept(slug);
  if (!concept) notFound();

  const related = projectConcepts.filter(project => project.slug !== slug).slice(0, 2);
  const url = `${siteConfig.url}/projects/${concept.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${concept.title} — Design Concept | ${siteConfig.name}`,
        description: `${concept.description} AI-generated design concept.`,
        inLanguage: "en-PK",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/projects` },
          { "@type": "ListItem", position: 3, name: concept.title, item: url },
        ],
      },
    ],
  };

  return (
    <ProjectsMotion>
      <JsonLd data={structuredData} />
      <article>
        <section className="nuovo-project-detail-intro" aria-labelledby="concept-title">
          <div className="nuovo-project-shell">
            <nav className="nuovo-project-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/projects">Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{concept.title}</span>
            </nav>
            <div data-project-reveal>
              <p className="nuovo-project-kicker">{concept.category} · Design concept</p>
              <h1 id="concept-title">{concept.title}</h1>
              <p className="nuovo-project-detail-lead">{concept.description}</p>
            </div>
          </div>
        </section>
        <figure className="nuovo-project-detail-figure">
          <div className="nuovo-project-detail-image">
            <Image src={concept.image} alt={concept.alt} fill sizes="100vw" loading="eager" fetchPriority="high" />
          </div>
          <figcaption className="nuovo-project-shell">AI-generated design concept — not a completed NUOVO project.</figcaption>
        </figure>
        <section className="nuovo-project-detail-narrative" aria-labelledby="concept-idea">
          <div className="nuovo-project-shell nuovo-project-detail-story" data-project-reveal>
            <h2 id="concept-idea">The design <em>idea.</em></h2>
            <p>{concept.narrative}</p>
          </div>
        </section>
        <section className="nuovo-project-highlights" aria-labelledby="concept-details">
          <div className="nuovo-project-shell">
            <h2 id="concept-details" data-project-reveal>Considered <em>details.</em></h2>
            <div className="nuovo-project-highlights-grid">
              {concept.highlights.map(item => (
                <div key={item.title} data-project-reveal><h3>{item.title}</h3><p>{item.text}</p></div>
              ))}
            </div>
          </div>
        </section>
      </article>
      <section className="nuovo-project-related" aria-labelledby="related-concepts-title">
        <div className="nuovo-project-shell">
          <div className="nuovo-project-related-heading" data-project-reveal>
            <h2 id="related-concepts-title">Explore more <em>concepts.</em></h2>
            <Link href="/projects" className="nuovo-project-back"><ArrowLeft size={16} aria-hidden="true" /> All concepts</Link>
          </div>
          <div className="nuovo-project-grid">
            {related.map(project => <ProjectCard project={project} key={project.slug} />)}
          </div>
        </div>
      </section>
      <section className="nuovo-project-cta" aria-labelledby="concept-cta-title">
        <div className="nuovo-project-shell nuovo-project-cta-inner" data-project-reveal>
          <h2 id="concept-cta-title">Discuss your <em>own project.</em></h2>
          <Link href={`/contact?project=${encodeURIComponent(concept.title)}`} className="nuovo-project-button">Start a Project <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </ProjectsMotion>
  );
}

export default function ProjectDetailPage(props: Props) {
  return (
    <Suspense fallback={<div className="nuovo-project-loading" role="status">Loading design concept…</div>}>
      <ProjectContent {...props} />
    </Suspense>
  );
}
