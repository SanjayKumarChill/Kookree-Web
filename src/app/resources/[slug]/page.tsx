import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { articles, getArticle } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Insight" };
  return { title: article.title, description: article.dek };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article className="bg-paper pb-16 pt-32">
        <div className="container-site max-w-3xl">
          <p className="eyebrow">{article.category}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-lg leading-7 text-muted">{article.dek}</p>
          <p className="mt-4 text-sm text-muted">
            {article.date} · {article.readTime}
          </p>
          <div className="mt-10 space-y-8">
            {article.body.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-7 text-charcoal/85">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <Link href="/resources" className="btn btn-outline mt-10">
            Back to resources
          </Link>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
