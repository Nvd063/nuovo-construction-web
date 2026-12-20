import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle, Mail } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getService, services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { whatsappLink, emailLink } from "@/lib/contact-links";
import "../services.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(service => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

async function ServiceContent({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const url = new URL(`/services/${service.slug}`, siteConfig.url).href;
  const home = new URL("/", siteConfig.url).href;
  const inquiry = `Hello NUOVO, I would like to discuss ${service.name}.`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        url,
        description: service.description,
        provider: { "@id": `${home}#organization` },
        areaServed: { "@type": "Country", name: siteConfig.country },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: service.title,
        description: service.description,
        isPartOf: { "@id": `${home}#website` },
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: home },
          { "@type": "ListItem", position: 2, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <article className="nuovo-detail-svc-page">
      <JsonLd data={structuredData} />
      <div className="nuovo-detail-svc-shell">
        <nav className="nuovo-detail-svc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{service.name}</span>
        </nav>
        <section className="nuovo-detail-svc-hero">
          <div className="nuovo-detail-svc-intro">
            <h1>{service.name}</h1>
            <p>{service.introduction}</p>
            <Link className="nuovo-detail-svc-button" href={`/contact?service=${encodeURIComponent(service.name)}`}>
              Start a Project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a className="nuovo-detail-svc-link" href={whatsappLink(inquiry)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <figure className="nuovo-detail-svc-figure">
            <div className="nuovo-detail-svc-image">
              <Image src={service.image} alt={service.alt} fill sizes="(max-width: 800px) 100vw, 48vw" loading="eager" fetchPriority="high" />
            </div>
            <figcaption>AI-generated design visualization, for illustration.</figcaption>
          </figure>
        </section>
        <section className="nuovo-detail-svc-scope" aria-labelledby="scope-title">
          <h2 id="scope-title">What we can <em>discuss.</em></h2>
          <div className="nuovo-detail-svc-grid">
            {service.scope.map(item => (
              <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>
            ))}
          </div>
        </section>
        <section className="nuovo-detail-svc-related" aria-labelledby="related-services">
          <h2 id="related-services">Explore other services</h2>
          <ul>{services.filter(item => item.slug !== service.slug).map(item => (
            <li key={item.slug}><Link href={`/services/${item.slug}`}>{item.name}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          ))}</ul>
        </section>
        <section className="nuovo-detail-svc-contact">
          <h2>Let’s discuss your project.</h2>
          <a className="nuovo-detail-svc-link" href={emailLink(`Inquiry — ${service.name}`, inquiry)}>
            <Mail size={18} aria-hidden="true" /> Email NUOVO
          </a>
        </section>
      </div>
    </article>
  );
}

export default function ServicePage(props: Props) {
  return <Suspense fallback={<div className="nuovo-detail-svc-loading" role="status">Loading service…</div>}><ServiceContent {...props} /></Suspense>;
}
