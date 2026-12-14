import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/ui/brand";
import { business, navigation } from "@/data/business";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>{business.tagline}</p><p>Independent software development studio<br />{business.location}</p></div>
          <nav aria-label="Footer navigation"><h2>Explore</h2>{navigation.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
          <nav aria-label="Footer services"><h2>Services</h2>{services.map(service => <Link key={service.id} href={`/services#${service.id}`}>{service.name}</Link>)}</nav>
          <div><h2>Get in touch</h2><a href={`mailto:${business.email}`}>{business.email}</a><a href={business.phoneHref}>{business.phone}</a>
            <div className="socials"><a href={business.github}>GitHub <ArrowUpRight size={14} /></a><a href={business.linkedin}>LinkedIn <ArrowUpRight size={14} /></a></div>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><Link href="/privacy">Privacy policy</Link></div>
      </div>
    </footer>
  );
}
