import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { projects } from "@/data/projects";

type Project = (typeof projects)[number];

export function ProjectPreview({ project, hero = false, sizes = "(max-width: 760px) 90vw, 48vw" }: {
  project: Project;
  hero?: boolean;
  sizes?: string;
}) {
  const { preview } = project;
  return (
    <figure className={`project-figure preview-${project.slug}${hero ? " preview-hero" : ""}`}>
      <div className="project-art">
        {preview ? (
          <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height}
            sizes={sizes} preload={hero} />
        ) : (
          <div className="preview-placeholder">
            <ImageIcon size={25} strokeWidth={1.5} aria-hidden="true" />
            <strong>{project.name}</strong>
            <span>Screenshot placeholder</span>
          </div>
        )}
      </div>
      <figcaption>{preview?.caption ?? "Application screenshot pending"}</figcaption>
    </figure>
  );
}
