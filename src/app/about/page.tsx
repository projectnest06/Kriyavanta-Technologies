import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About the Studio", "Meet Darshan T., founder of Kriyavanta Technologies and an independent software developer in Tumakuru, Karnataka.", "/about");

export default function About() {
  return (
    <>
      <header className="page-header"><div className="shell">
        <p className="eyebrow">About the studio</p><h1>Independent software development in Tumakuru</h1>
        <p>Kriyavanta Technologies is a founder-led studio for businesses that need a website, a custom tool, or a better way to handle repeated work.</p>
      </div></header>
      <section className="section shell two-columns">
        <div><p className="eyebrow">Founder &amp; Software Developer</p><h2>{business.founder}</h2>
          <p className="location"><MapPin size={18} /> {business.location}</p></div>
        <div className="reading-copy">
          <p>I work with small businesses, restaurants, hotels, retailers, transport operators, startups and educational institutions. I start by understanding how you do the work today and what you want to make easier.</p>
          <p>You’ll speak directly with me through planning, development and launch. We’ll agree on the scope and price up front, review the work as it takes shape and discuss what support makes sense after launch.</p>
          <p>I’ve built a mobile-first fleet management app for PTJ Travels, a digital marketplace called ProjectNest and a real-time project dashboard.</p>
          <Link className="text-link" href="/work">Explore My Work <ArrowUpRight size={18} /></Link>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
