"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { NoticeBanner } from "@/components/admin/notice";
import { deletePost, listPosts } from "@/lib/admin-data";
import type { BlogPost } from "@/lib/content";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState<BlogPost | null>(null);

  async function refresh() {
    try {
      setPosts(await listPosts());
    } catch {
      setNotice({ tone: "error", text: "Blog posts could not be loaded. Please try again." });
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Blog</h1>
          <p className="mt-2 text-sm text-muted">Write articles for visitors. Drafts stay private until you publish.</p>
        </div>
        <Link href="/admin/blog/new" className="btn btn-dark">
          Add blog post
        </Link>
      </div>
      <NoticeBanner notice={notice} />
      <div className="space-y-3">
        {posts.map((post) => (
          <article key={post.id} className="rounded-[24px] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">
                  {post.status === "published" ? "Published" : "Draft"}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold">{post.title || "Untitled post"}</h2>
                <p className="mt-2 text-sm text-muted">{post.dek}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/admin/blog/${post.id}`} className="btn btn-dark">
                  Edit
                </Link>
                {post.status === "published" ? (
                  <Link href={`/blog/${post.slug}`} className="btn btn-outline" target="_blank">
                    View on site
                  </Link>
                ) : null}
                <button type="button" className="btn btn-outline" onClick={() => setPending(post)}>
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <ConfirmDelete
        open={Boolean(pending)}
        title={pending?.title || "this post"}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (!pending) return;
          try {
            await deletePost(pending.id);
            setNotice({ tone: "success", text: "The blog post was deleted." });
            setPending(null);
            await refresh();
          } catch {
            setNotice({ tone: "error", text: "The blog post could not be deleted." });
          }
        }}
      />
    </div>
  );
}
