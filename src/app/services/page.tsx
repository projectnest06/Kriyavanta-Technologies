import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { organizationId, pageMetadata } from "@/lib/metadata";

const description = "Website development in Tumakuru, custom business software across Karnataka, and practical automation, AI and ongoing technical support.";

export const metadata = pageMetadata("Services", description, "/services");

export default function Services() {
  return (
    <>
      <header className="page-header">
        <div className="shell"><p className="eyebrow">Services</p><h1>Websites, software and automation</h1>
          <p>From a restaurant website to a system for managing orders, I build software around the daily work of small and medium businesses.</p></div>
      </header>
      <section className="section shell" aria-label="Software development services">
        <div className="service-directory">
          {services.map(({ id, name, description: summary, examples, icon: Icon }) => (
            <article className="service-entry" key={id} id={id}>
              <div><Icon size={28} aria-hidden="true" /><h2>{name}</h2><p>{summary}</p></div>
              <ul>{examples.map(example => <li key={example}>{example}</li>)}</ul>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/work">See Examples of Our Work <ArrowUpRight size={18} /></Link>
      </section>
      <ContactCta />
      <JsonLd data={{ "@graph": services.map(service => ({
        "@type": "Service", name: service.name, description: service.description,
        provider: { "@id": organizationId() }, areaServed: [business.city, business.region],
      })) }} />
    </>
  );
}
