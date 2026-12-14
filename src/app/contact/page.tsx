import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Discuss your website, custom software or automation project with Kriyavanta Technologies in Tumakuru.", "/contact");

export default function Contact() {
  return (
    <>
      <header className="page-header"><div className="shell">
        <p className="eyebrow">Contact</p><h1>Let’s discuss your project</h1>
        <p>Tell me a little about your business, what you want to build and where you need help.</p>
      </div></header>
      <section className="section shell contact-layout" aria-label="Contact and project enquiry">
        <aside className="contact-info">
          <h2>Get in touch directly</h2>
          <ul>
            <li><Mail size={20} /><div><strong>Email</strong><a href={`mailto:${business.email}`}>{business.email}</a></div></li>
            <li><Phone size={20} /><div><strong>Phone</strong><a href={business.phoneHref}>{business.phone}</a></div></li>
            <li><MessageCircle size={20} /><div><strong>WhatsApp</strong><a href={business.whatsapp}>Start a chat <ArrowUpRight size={14} /></a></div></li>
            <li><MapPin size={20} /><div><strong>Based in</strong><span>{business.location}</span></div></li>
          </ul>
          <Link className="text-link" href="/privacy">Privacy policy <ArrowUpRight size={15} /></Link>
        </aside>
        <EnquiryForm />
      </section>
    </>
  );
}
