import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { ProjectPreview } from "@/components/projects/project-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.summary, `/work/${project.slug}`);
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <header className="page-header">
        <div className="shell"><Link href="/work" className="text-link back-link"><ArrowLeft size={17} /> All Projects</Link>
          <p className="eyebrow">{project.category}</p><h1>{project.name}</h1>
          <p>{project.overview}</p>
          <ul className="case-facts" aria-label="Project details">
            <li><span>Project type</span>{project.type}</li>
            <li><span>Status</span>{project.status}</li>
          </ul>
          <a className="button" href={project.url}>{project.linkLabel} <ArrowUpRight size={18} /></a>
        </div>
      </header>
      <div className="section shell">
        <ProjectPreview project={project} sizes="(max-width: 1250px) 90vw, 1160px" />
        <div className="case-content">
          <section><h2>The challenge</h2><ul className="plain-list">{project.challenges.map(challenge => <li key={challenge}>{challenge}</li>)}</ul></section>
          <section><h2>The solution</h2><p>{project.solution}</p></section>
          <section><h2>What it does</h2><ul className="check-list case-features">{project.features.map(feature => <li key={feature}><Check size={19} aria-hidden="true" />{feature}</li>)}</ul></section>
          <section><h2>Business benefits</h2><p>{project.value}</p></section>
          <section><h2>Technology stack</h2><ul className="stack-list">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul></section>
        </div>
      </div>
      <ContactCta title="Need a similar solution for your business?" />
    </>
  );
}
