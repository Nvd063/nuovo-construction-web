import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectConcept } from "@/data/projects";

export default function ProjectCard({ project, eager = false }: { project: ProjectConcept; eager?: boolean }) {
  return (
    <article className="nuovo-project-card">
      <Link href={`/projects/${project.slug}`} className="nuovo-project-card-link">
        <div className="nuovo-project-card-image">
          <Image src={project.image} alt={project.alt} fill loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 43vw, 610px" />
          <span className="nuovo-project-card-status">Design concept</span>
        </div>
        <div className="nuovo-project-card-caption">
          <div>
            <p>{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="nuovo-project-card-arrow" aria-hidden="true">
            <ArrowUpRight size={21} />
          </span>
        </div>
      </Link>
    </article>
  );
}
