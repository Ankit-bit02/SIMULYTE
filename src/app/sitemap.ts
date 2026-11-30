import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { articles } from "@/content/articles";

const UPDATED = "2026-11-30"; // change when content changes

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/solutions", "/industries", "/technology", "/pricing", "/resources", "/about", "/contact", "/privacy", "/terms", "/cookies"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: UPDATED, priority: p === "" ? 1 : 0.7 })),
    ...articles.map((a) => ({ url: `${site.url}/resources/${a.slug}`, lastModified: a.date, priority: 0.5 })),
  ];
}