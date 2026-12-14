import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/projects/project-preview";
import { projects } from "@/data/projects";

export function ProjectList({ featured = false }: { featured?: boolean }) {
  const entries = featured ? projects.slice(0, 2) : projects;
  return (
    <div className="project-list">
      {entries.map(project => (
        <article className="project-row" key={project.slug}>
          <ProjectPreview project={project} />
          <div className="project-details">
            <p className="eyebrow">{project.category}</p>
            <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
            <p>{project.summary}</p>
            <p className="project-type">{project.type}</p>
            <Link className="text-link" href={`/work/${project.slug}`} aria-label={`Read the ${project.name} case study`}>View Case Study <ArrowUpRight size={17} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
