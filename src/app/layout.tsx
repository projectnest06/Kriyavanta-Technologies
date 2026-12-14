import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { business } from "@/data/business";
import { organizationId, siteUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <JsonLd data={{
          "@type": "Organization", "@id": organizationId(), name: business.name,
          url: siteUrl, description: business.description,
          email: business.email, telephone: business.phone,
          founder: { "@type": "Person", name: business.founder, jobTitle: business.role },
          address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.region, addressCountry: "IN" },
        }} />
      </body>
    </html>
  );
}
