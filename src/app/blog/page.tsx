import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getPosts } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { newsItems } from "@/lib/news";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/blog", t.blog.metaTitle, t.blog.metaDescription);
}

export default async function BlogPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const posts = await getPosts(locale);

  return (
    <>
      <PageHero eyebrow={t.blog.eyebrow} title={t.blog.title} lede={t.blog.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid min-w-0 gap-4 md:grid-cols-2">
          {newsItems.map((item) => (
            <article key={item.href} className="card-light min-w-0 rounded-[24px] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle break-words">
                {item.source} · {item.date}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] break-words">
                {locale === "zh" ? item.titleZh : item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted break-words">{locale === "zh" ? item.summaryZh : item.summary}</p>
              <a href={item.href} className="btn btn-outline mt-5" target="_blank" rel="noreferrer">
                {t.blog.source}
              </a>
            </article>
          ))}
        </div>
      </section>
      {posts.length > 0 ? (
        <section className="bg-paper-2 py-16">
          <div className="container-site">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.blog.articles}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {posts.map((article) => (
                <article key={article.slug} className="card-light rounded-[24px] p-6">
                  {article.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={article.coverUrl} alt="" className="mb-4 max-h-44 w-full rounded-2xl object-cover" />
                  ) : null}
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{article.category}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
                    <Link href={`/blog/${article.slug}`} className="hover:text-periwinkle">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{article.dek}</p>
                  <p className="mt-4 text-xs text-muted">
                    {article.publishedAt} · {article.readTime}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <CtaBanner />
    </>
  );
}
