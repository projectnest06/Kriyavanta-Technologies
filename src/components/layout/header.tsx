"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Brand } from "@/components/ui/brand";
import { navigation } from "@/data/business";

export function Header() {
  const path = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (mobileMenu.current) mobileMenu.current.open = false;
  }

  const links = navigation.map(({ href, label }) => {
    const active = path === href || (href !== "/" && path.startsWith(href + "/"));
    return <Link href={href} key={href} data-active={active || undefined}
      aria-current={path === href ? "page" : undefined} onClick={closeMenu}>{label}</Link>;
  });

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop-nav">{links}</nav>
        <Link className="button button-header" href="/contact">Let’s Talk <ArrowUpRight size={17} /></Link>
        <details className="mobile-nav" ref={mobileMenu} onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenu.current?.open) {
            closeMenu();
            mobileMenu.current.querySelector("summary")?.focus();
          }
        }}>
          <summary><Menu size={20} /> Menu</summary>
          <nav aria-label="Mobile navigation">{links}<Link href="/contact" className="button" onClick={closeMenu}>Let’s Talk <ArrowUpRight size={17} /></Link></nav>
        </details>
      </div>
    </header>
  );
}
