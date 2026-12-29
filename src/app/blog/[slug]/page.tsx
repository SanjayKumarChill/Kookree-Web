import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { getPost, getPosts } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { sanitizeHtml } from "@/lib/sanitize";
import { getMessages } from "@/messages";

export const dynamic = "force-dynamic";
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts("en");
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = getMessages(locale);
  const post = await getPost(slug, locale);
  if (!post) return { title: t.blog.metaTitle };
  return localizedMetadata(`/blog/${post.slug}`, post.seoTitle || post.title, post.seoDescription || post.dek);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = getMessages(locale);
  const post = await getPost(slug, locale);
  if (!post) notFound();

  return (
    <>
      <article className="bg-paper pb-16 pt-32">
        <div className="container-site max-w-3xl">
          <p className="eyebrow">{post.category}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-7 text-muted">{post.dek}</p>
          <p className="mt-4 text-sm text-muted">
            {post.author} · {post.publishedAt} · {post.readTime}
          </p>
          {post.coverUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.coverUrl} alt="" className="mt-8 max-h-[420px] w-full rounded-[28px] object-cover" />
          ) : null}
          <div
            className="prose-kookree mt-10 text-base leading-7 text-charcoal/85"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.bodyHtml) }}
          />
          <Link href="/blog" className="btn btn-outline mt-10">
            {t.blog.back}
          </Link>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
