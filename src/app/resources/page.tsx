import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Resources and Insights",
  description:
    "Briefings on vision-language models, on-premise versus cloud video AI, preset CCTV analytics, and privacy-by-design video intelligence.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Briefings for teams evaluating video intelligence."
        lede="Practical notes on VLMs, deployment choices, and the limits of preset-only CCTV analytics."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.slug} className="card-light rounded-[24px] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{article.category}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
                <Link href={`/resources/${article.slug}`} className="hover:text-periwinkle">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{article.dek}</p>
              <p className="mt-4 text-xs text-muted">
                {article.date} · {article.readTime}
              </p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
