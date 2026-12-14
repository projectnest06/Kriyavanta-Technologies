import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectList } from "@/components/projects/project-list";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our Work", "Explore three projects by Kriyavanta Technologies: fleet management for PTJ Travels, the ProjectNest marketplace and a real-time project dashboard.", "/work");

export default function Work() {
  return (
    <>
      <header className="page-header"><div className="shell">
        <p className="eyebrow">Our work</p><h1>Software we’ve built</h1>
        <p>Explore a client fleet system, a founder-owned digital marketplace and a technical showcase for project management.</p>
      </div></header>
      <section className="section shell" aria-labelledby="projects-heading"><h2 id="projects-heading" className="sr-only">Projects</h2><ProjectList /></section>
      <ContactCta />
    </>
  );
}
