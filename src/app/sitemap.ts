import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kookree.ai";
  const routes = [
    "",
    "/platform",
    "/solutions",
    "/technology",
    "/security",
    "/customers",
    "/organisations",
    "/resources",
    "/company",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-12-20"),
    })),
    ...articles.map((article) => ({
      url: `${base}/resources/${article.slug}`,
      lastModified: new Date("2026-12-20"),
    })),
  ];
}
