import type { MetadataRoute } from "next";
import { navLinks, site } from "@/data/site";

const extraPaths = ["/projects", "/alumni", "/news", "/downloads", "/resources"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navLinks.map((l) => l.href),
    ...extraPaths,
  ];
  return Array.from(new Set(paths)).map((path) => ({
    url: `${site.siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
