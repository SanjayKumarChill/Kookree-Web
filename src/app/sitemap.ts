import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { siteUrl } from "@/lib/supabase/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const posts = await getPosts();
  const routes = [
    "",
    "/platform",
    "/solutions",
    "/technology",
    "/security",
    "/customers",
    "/organisations",
    "/blog",
    "/careers",
    "/company",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(),
    })),
  ];
}
