import type { Metadata } from "next";
import { business } from "@/data/business";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin
  : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = siteUrl ? new URL(path, siteUrl) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { title, description, url, siteName: business.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary", title, description },
  };
}

export function organizationId() {
  return siteUrl ? `${siteUrl}/#organization` : "#organization";
}
