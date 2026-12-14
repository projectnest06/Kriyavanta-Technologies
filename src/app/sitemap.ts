import type { MetadataRoute } from "next";
import { navigation } from "@/data/business";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = [...navigation.map(item => item.href), ...projects.map(project => `/work/${project.slug}`), "/privacy"];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
