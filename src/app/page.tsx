import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectList } from "@/components/projects/project-list";
import { ProjectPreview } from "@/components/projects/project-preview";
import { advantages, business, process } from "@/data/business";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Website & Software Development in Tumakuru", business.description, "/");

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow location"><MapPin size={16} /> Tumakuru, Karnataka</p>
            <h1>Technology that works for your <span>business.</span></h1>
            <p className="hero-lead">{business.description}</p>
            <div className="actions">
              <Link className="button" href="/work">Explore Our Work <ArrowUpRight size={19} /></Link>
              <Link className="button button-outline" href="/contact">Discuss Your Project <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="hero-media"><ProjectPreview project={projects[1]} sizes="(max-width: 760px) 85vw, (max-width: 1312px) 43vw, 540px" hero /></div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <div><p className="eyebrow">Selected work</p><h2>Software in use</h2></div>
          <Link className="text-link" href="/work">View All Projects <ArrowUpRight size={18} /></Link>
        </div>
        <ProjectList featured />
      </section>
      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">Services</p><h2>What I can build for you</h2></div>
            <Link className="text-link" href="/services">Explore Services <ArrowUpRight size={18} /></Link>
          </div>
          <div className="service-grid">
            {services.map(({ id, name, description, examples, icon: Icon }) => (
              <article className="service-tile" key={id}>
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                <h3><Link href={`/services#${id}`}>{name}</Link></h3>
                <p>{description}</p>
                <ul className="plain-list">{examples.map(example => <li key={example}>{example}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell two-columns">
        <div><p className="eyebrow">Development process</p><h2>How we’ll work together</h2></div>
        <ol className="process-list">{process.map(([title, description], index) => (
          <li key={title}><span className="step" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></li>
        ))}</ol>
      </section>
      <section className="section section-muted">
        <div className="shell two-columns">
          <div><p className="eyebrow">Why Kriyavanta</p><h2>Work directly with your developer</h2></div>
          <ul className="check-list">{advantages.map(advantage => (
            <li key={advantage}><Check size={20} aria-hidden="true" />{advantage}</li>
          ))}</ul>
        </div>
      </section>
      <section className="section shell two-columns">
        <div><p className="eyebrow">Meet the founder</p><h2>{business.founder}</h2><p>{business.role}</p></div>
        <div><p className="intro">I’m an independent software developer based in Tumakuru. I build websites and software for businesses that want a simpler way to handle day-to-day work.</p>
          <Link className="text-link" href="/about">About the Studio <ArrowUpRight size={18} /></Link>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
