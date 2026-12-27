import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getPosts } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/resources", t.resources.metaTitle, t.resources.metaDescription);
}

export default async function ResourcesPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const posts = await getPosts(locale);
  return (
    <>
      <PageHero eyebrow={t.resources.eyebrow} title={t.blog.title} lede={t.blog.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {posts.map((article) => (
            <article key={article.slug} className="card-light rounded-[24px] p-6">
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
