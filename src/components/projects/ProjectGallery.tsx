"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { projectCategories, projectConcepts, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(useGSAP);

type Filter = "All" | ProjectCategory;
const filters: readonly Filter[] = ["All", ...projectCategories];

export default function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const root = useRef<HTMLDivElement>(null);
  const visible = filter === "All" ? projectConcepts : projectConcepts.filter(project => project.category === filter);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".nuovo-project-card", {
        y: 12,
        stagger: .06,
        duration: .45,
        ease: "power2.out",
      });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [filter], revertOnUpdate: true });

  return (
    <section className="nuovo-project-gallery" aria-labelledby="project-gallery-title">
      <div className="nuovo-project-shell" ref={root}>
        <h2 id="project-gallery-title" className="sr-only">Explore architectural design concepts</h2>
        <div className="nuovo-project-filter-row">
          <div className="nuovo-project-filters" role="group" aria-label="Filter projects by design category">
            {filters.map(item => (
              <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? "is-active" : ""} onClick={() => setFilter(item)}>
                {item === "All" ? "All concepts" : item}
              </button>
            ))}
          </div>
          <p className="nuovo-project-count" aria-live="polite">{visible.length} {visible.length === 1 ? "concept" : "concepts"}</p>
        </div>
        <div className="nuovo-project-grid">
          {visible.map((project, index) => <ProjectCard key={project.slug} project={project} eager={filter === "All" && index === 0} />)}
        </div>
      </div>
    </section>
  );
}
