import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { siteUrl } from "@/lib/supabase/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const posts = await getPosts("en");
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
    ...routes.flatMap((route) => [
      {
        url: `${base}${route}`,
        lastModified: new Date(),
        alternates: { languages: { "en-SG": `${base}${route || "/"}`, "zh-Hans": `${base}${route || "/"}?lang=zh` } },
      },
    ]),
    ...posts.flatMap((post) => [
      {
        url: `${base}/blog/${post.slug}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            "en-SG": `${base}/blog/${post.slug}`,
            "zh-Hans": `${base}/blog/${post.slug}?lang=zh`,
          },
        },
      },
    ]),
  ];
}
