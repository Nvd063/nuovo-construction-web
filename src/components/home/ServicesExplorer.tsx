"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { homeServices } from "./home-services";

export default function ServicesExplorer() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <section className="nuovo-home-services" id="our-services" aria-labelledby="nuovo-services-title">
      <div className="nuovo-editorial-container">
        <div className="nuovo-services-heading" data-home-reveal>
          <div>
            <p className="nuovo-home-eyebrow">Our services</p>
            <h2 className="nuovo-home-heading" id="nuovo-services-title">
              From concept<br /><em>to completion.</em>
            </h2>
          </div>
          <p className="nuovo-services-lead">
            Explore our construction, design, renovation and property services.
          </p>
        </div>

        <div className="nuovo-service-explorer" data-home-reveal>
          <div className="nuovo-service-accordion">
            {homeServices.map((service, index) => {
              const expanded = active === index;
              return (
                <article key={service.slug} id={`service-${service.slug}`} className={`nuovo-service-item${expanded ? " is-expanded" : ""}`}>
                  <h3>
                    <button
                      type="button"
                      id={`service-button-${service.slug}`}
                      aria-expanded={expanded}
                      aria-disabled={expanded}
                      aria-controls={`service-panel-${service.slug}`}
                      onClick={() => setActive(index)}
                    >
                      <span>{service.name}</span>
                      {expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                    </button>
                  </h3>
                  <div
                    id={`service-panel-${service.slug}`}
                    role="region"
                    aria-labelledby={`service-button-${service.slug}`}
                    hidden={!expanded}
                    className="nuovo-service-panel"
                  >
                    <p>{service.description}</p>
                    <Link href={`/contact?service=${encodeURIComponent(service.name)}`} className="nuovo-service-inquiry">
                      Discuss this service <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                    {expanded && (
                      <figure className="nuovo-service-visual">
                        <div className="nuovo-service-photo">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 43vw, 620px"
                            style={{ objectPosition: service.imagePosition ?? "center" }}
                          />
                        </div>
                        <figcaption>
                          <span>{service.name}</span>
                          <span>Concept visualization</span>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
