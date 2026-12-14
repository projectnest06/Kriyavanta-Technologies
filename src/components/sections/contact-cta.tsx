import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { business } from "@/data/business";

export function ContactCta({ title = "Have a business problem that software could solve?" }: { title?: string }) {
  return (
    <section className="contact-cta">
      <div className="shell cta-inner">
        <div><h2>{title}</h2><p>Let’s discuss your requirements and find the right digital solution for your business.</p></div>
        <div className="cta-actions">
          <Link className="button button-light" href="/contact">Discuss Your Project <ArrowUpRight size={18} /></Link>
          <a className="button button-outline-light" href={business.whatsapp}><MessageCircle size={18} /> Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
