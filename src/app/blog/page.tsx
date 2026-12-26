import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getPosts } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description: "Briefings on vision-language models, deployment choices, preset CCTV analytics, and privacy-by-design video intelligence.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Briefings for teams evaluating video intelligence."
        lede="Practical notes on VLMs, deployment choices, and the limits of preset-only CCTV analytics."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {posts.map((article) => (
            <article key={article.slug} className="card-light rounded-[24px] p-6">
              {article.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.coverUrl} alt="" className="mb-4 max-h-44 w-full rounded-2xl object-cover" />
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{article.category}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
                <Link href={`/blog/${article.slug}`} className="hover:text-periwinkle">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{article.dek}</p>
              <p className="mt-4 text-xs text-muted">
                {article.publishedAt} · {article.readTime}
              </p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
