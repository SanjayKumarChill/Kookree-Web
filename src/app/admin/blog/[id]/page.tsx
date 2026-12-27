"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ImageDrop } from "@/components/admin/image-drop";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import { VisualEditor } from "@/components/admin/visual-editor";
import { blankPost, isPreviewMode, listPosts, savePost } from "@/lib/admin-data";
import type { BlogPost } from "@/lib/content";
import { slugify } from "@/lib/sanitize";

export default function AdminBlogEditorPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  const dirty = useMemo(() => Boolean(post) && JSON.stringify(post) !== saved, [post, saved]);
  useUnsavedWarning(dirty);

  useEffect(() => {
    if (params.id === "new") {
      const next = blankPost();
      setPost(next);
      setSaved(JSON.stringify(next));
      return;
    }
    listPosts()
      .then((posts) => {
        const found = posts.find((item) => item.id === params.id);
        if (!found) {
          setNotice({ tone: "error", text: "That blog post could not be found." });
          return;
        }
        setPost(found);
        setSaved(JSON.stringify(found));
      })
      .catch(() => setNotice({ tone: "error", text: "The blog post could not be loaded." }));
  }, [params.id]);

  useEffect(() => {
    if (!post || !dirty) return;
    const timer = window.setTimeout(() => {
      void persist(false);
    }, 2500);
    return () => window.clearTimeout(timer);
    // Autosave after a short pause.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post, dirty]);

  async function persist(showMessage: boolean) {
    if (!post) return;
    if (!post.title.trim()) {
      if (showMessage) setNotice({ tone: "error", text: "Please add a title before saving." });
      return;
    }
    try {
      const next = await savePost({ ...post, slug: post.slug || slugify(post.title) });
      setPost(next);
      setSaved(JSON.stringify(next));
      if (params.id === "new") router.replace(`/admin/blog/${next.id}`);
      if (showMessage) setNotice({ tone: "success", text: "Blog post saved." });
    } catch {
      setNotice({ tone: "error", text: "The blog post could not be saved." });
    }
  }

  if (!post) {
    return <NoticeBanner notice={notice ?? { tone: "error", text: "Loading blog post…" }} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/blog" className="text-sm font-semibold text-periwinkle">
            Back to blog
          </Link>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em]">
            {params.id === "new" ? "Add blog post" : "Edit blog post"}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {post.status === "published" && post.slug && !post.id.startsWith("new-") ? (
            <Link href={`/blog/${post.slug}`} className="btn btn-outline" target="_blank">
              View on site
            </Link>
          ) : null}
          <button type="button" className="btn btn-dark" onClick={() => void persist(true)}>
            Save
          </button>
        </div>
      </div>
      <NoticeBanner notice={notice} />
      <p className="text-sm text-muted">{dirty ? "Unsaved changes. The page will also save automatically after a short pause." : "All changes saved."}</p>
      <LanguageTabs value={lang} onChange={setLang} />
      <p className="text-sm text-muted">Chinese is optional. If a Chinese field is empty, the website shows the English text.</p>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
        <div className="space-y-4 rounded-[28px] bg-white p-5">
          {lang === "en" ? (
            <>
          <Field label="Title" hint="This is the headline visitors will see." value={post.title} onChange={(title) => setPost({ ...post, title })} />
          <Field label="Short summary" hint="One or two sentences shown on the blog list." value={post.dek} onChange={(dek) => setPost({ ...post, dek })} />
          <Field label="Category" hint="For example: Technology, Security, or Trust." value={post.category} onChange={(category) => setPost({ ...post, category })} />
          <Field label="Author" hint="Usually Kookree, or the name of the writer." value={post.author} onChange={(author) => setPost({ ...post, author })} />
          <VisualEditor value={post.bodyHtml} onChange={(bodyHtml) => setPost({ ...post, bodyHtml })} />
            </>
          ) : (
            <>
          <Field label="Chinese title" hint="Optional. Shown when a visitor chooses 中文." value={post.titleZh} onChange={(titleZh) => setPost({ ...post, titleZh })} />
          <Field label="Chinese short summary" hint="Optional. Shown on the Chinese blog list." value={post.dekZh} onChange={(dekZh) => setPost({ ...post, dekZh })} />
          <Field label="Chinese category" hint="Optional. For example 技术 or 安全." value={post.categoryZh} onChange={(categoryZh) => setPost({ ...post, categoryZh })} />
          <VisualEditor value={post.bodyHtmlZh || "<p></p>"} onChange={(bodyHtmlZh) => setPost({ ...post, bodyHtmlZh })} />
            </>
          )}
          <ImageDrop
            label="Cover image"
            hint="Optional. Drop a wide image that represents the article."
            value={post.coverUrl}
            preview={isPreviewMode()}
            onChange={(coverUrl) => setPost({ ...post, coverUrl })}
          />
          {lang === "en" ? (
            <>
          <Field label="Search title" hint="Optional. Leave blank to use the article title." value={post.seoTitle} onChange={(seoTitle) => setPost({ ...post, seoTitle })} />
          <Field
            label="Search description"
            hint="Optional. A short sentence for Google and link previews."
            value={post.seoDescription}
            onChange={(seoDescription) => setPost({ ...post, seoDescription })}
          />
            </>
          ) : (
            <>
          <Field label="Chinese search title" hint="Optional. Used for Chinese search and link previews." value={post.seoTitleZh} onChange={(seoTitleZh) => setPost({ ...post, seoTitleZh })} />
          <Field label="Chinese search description" hint="Optional. A short Chinese sentence for search results." value={post.seoDescriptionZh} onChange={(seoDescriptionZh) => setPost({ ...post, seoDescriptionZh })} />
            </>
          )}
          <label className="block text-sm font-semibold">
            Visibility
            <select
              className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm"
              value={post.status}
              onChange={(event) => setPost({ ...post, status: event.target.value === "published" ? "published" : "draft" })}
            >
              <option value="draft">Draft — hidden from visitors</option>
              <option value="published">Published — visible on the website</option>
            </select>
          </label>
          <p className="text-sm text-muted">The page address is created automatically from the title.</p>
        </div>
        <aside className="rounded-[28px] bg-ink p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">Live preview</p>
          {post.coverUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.coverUrl} alt="" className="mt-4 max-h-40 w-full rounded-2xl object-cover" />
          ) : null}
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">{lang === "zh" ? post.categoryZh || post.category : post.category}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold">{(lang === "zh" ? post.titleZh : post.title) || "Untitled post"}</h2>
          <p className="mt-3 text-sm leading-6 text-white/70">{(lang === "zh" ? post.dekZh : post.dek) || "The short summary will appear here."}</p>
          <div className="prose-kookree mt-4 text-sm leading-6 text-white/80" dangerouslySetInnerHTML={{ __html: lang === "zh" ? post.bodyHtmlZh || post.bodyHtml : post.bodyHtml }} />
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="mt-1 block text-sm font-normal text-muted">{hint}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm font-normal"
      />
    </label>
  );
}
