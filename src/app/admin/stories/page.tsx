"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { ImageDrop } from "@/components/admin/image-drop";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import { VisualEditor } from "@/components/admin/visual-editor";
import { deleteStory, isPreviewMode, listStories, saveStory } from "@/lib/admin-data";
import type { CaseStudy } from "@/lib/content";
import { slugify } from "@/lib/sanitize";

export default function AdminStoriesPage() {
  const [items, setItems] = useState<CaseStudy[]>([]);
  const [editing, setEditing] = useState<CaseStudy | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState<CaseStudy | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  useUnsavedWarning(Boolean(editing) && JSON.stringify(editing) !== saved);

  async function refresh() {
    setItems(await listStories());
  }

  useEffect(() => {
    refresh().catch(() => setNotice({ tone: "error", text: "Stories could not be loaded." }));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Stories</h1>
          <p className="mt-2 text-sm text-muted">Public customer stories and milestones shown on the Customers page.</p>
        </div>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => {
            const next: CaseStudy = {
              id: `new-${Date.now()}`,
              slug: "",
              title: "",
              summary: "",
              bodyHtml: "<p></p>",
              coverUrl: "",
              organisation: "",
              status: "draft",
              sortOrder: items.length + 1,
              titleZh: "",
              summaryZh: "",
              bodyHtmlZh: "",
              organisationZh: "",
            };
            setEditing(next);
            setSaved(JSON.stringify(next));
          }}
        >
          Add story
        </button>
      </div>
      <NoticeBanner notice={notice} />
      {editing ? (
        <section className="space-y-4 rounded-[28px] bg-white p-5">
          <LanguageTabs value={lang} onChange={setLang} />
          <p className="text-sm text-muted">Chinese is optional. Empty Chinese fields fall back to English on the website.</p>
          {lang === "en" ? (
            <>
          <Field label="Title" hint="The headline for this story." value={editing.title} onChange={(title) => setEditing({ ...editing, title })} />
          <Field label="Organisation" hint="Who the story is about, if you can name them publicly." value={editing.organisation} onChange={(organisation) => setEditing({ ...editing, organisation })} />
          <label className="block text-sm font-semibold">
            Short summary
            <span className="mt-1 block text-sm font-normal text-muted">Shown on the Customers page.</span>
            <textarea value={editing.summary} onChange={(event) => setEditing({ ...editing, summary: event.target.value })} rows={3} className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal" />
          </label>
          <VisualEditor label="Story text" value={editing.bodyHtml} onChange={(bodyHtml) => setEditing({ ...editing, bodyHtml })} />
            </>
          ) : (
            <>
          <Field label="Chinese title" hint="Optional. Shown when a visitor chooses 中文." value={editing.titleZh} onChange={(titleZh) => setEditing({ ...editing, titleZh })} />
          <Field label="Chinese organisation" hint="Optional Chinese name for the organisation." value={editing.organisationZh} onChange={(organisationZh) => setEditing({ ...editing, organisationZh })} />
          <label className="block text-sm font-semibold">
            Chinese short summary
            <span className="mt-1 block text-sm font-normal text-muted">Optional. Shown on the Chinese Customers page.</span>
            <textarea value={editing.summaryZh} onChange={(event) => setEditing({ ...editing, summaryZh: event.target.value })} rows={3} className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal" />
          </label>
          <VisualEditor label="Chinese story text" value={editing.bodyHtmlZh || "<p></p>"} onChange={(bodyHtmlZh) => setEditing({ ...editing, bodyHtmlZh })} />
            </>
          )}
          <ImageDrop label="Cover image" hint="Optional image for this story." value={editing.coverUrl} preview={isPreviewMode()} onChange={(coverUrl) => setEditing({ ...editing, coverUrl })} />
          <label className="block text-sm font-semibold">
            Visibility
            <select className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value === "published" ? "published" : "draft" })}>
              <option value="draft">Draft — hidden from visitors</option>
              <option value="published">Published — visible on the website</option>
            </select>
          </label>
          <div className="rounded-[24px] bg-paper p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Live preview</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">{(lang === "zh" ? editing.titleZh : editing.title) || "Story title"}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{lang === "zh" ? editing.summaryZh || editing.summary : editing.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-dark"
              onClick={async () => {
                if (!editing.title.trim()) {
                  setNotice({ tone: "error", text: "Please add a title." });
                  return;
                }
                try {
                  await saveStory({ ...editing, slug: editing.slug || slugify(editing.title) });
                  setEditing(null);
                  setNotice({ tone: "success", text: "Story saved." });
                  await refresh();
                } catch {
                  setNotice({ tone: "error", text: "The story could not be saved." });
                }
              }}
            >
              Save
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>
              Cancel
            </button>
            <Link href="/customers" className="btn btn-outline" target="_blank">
              View on site
            </Link>
          </div>
        </section>
      ) : null}
      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-[24px] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{item.status === "published" ? "Published" : "Draft"}</p>
            <h2 className="mt-2 font-display text-xl font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-dark" onClick={() => { setEditing(item); setSaved(JSON.stringify(item)); }}>
                Edit
              </button>
              <Link href="/customers" className="btn btn-outline" target="_blank">
                View on site
              </Link>
              <button type="button" className="btn btn-outline" onClick={() => setPending(item)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
      <ConfirmDelete
        open={Boolean(pending)}
        title={pending?.title || "this story"}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (!pending) return;
          await deleteStory(pending.id);
          setPending(null);
          setNotice({ tone: "success", text: "Story deleted." });
          await refresh();
        }}
      />
    </div>
  );
}

function Field({ label, hint, value, onChange }: { label: string; hint: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="mt-1 block text-sm font-normal text-muted">{hint}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm font-normal" />
    </label>
  );
}
