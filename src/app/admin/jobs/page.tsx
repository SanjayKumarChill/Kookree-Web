"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { VisualEditor } from "@/components/admin/visual-editor";
import { deleteJob, listJobs, saveJob } from "@/lib/admin-data";
import type { JobOpening } from "@/lib/content";
import { slugify } from "@/lib/sanitize";

export default function AdminJobsPage() {
  const [items, setItems] = useState<JobOpening[]>([]);
  const [editing, setEditing] = useState<JobOpening | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState<JobOpening | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  useUnsavedWarning(Boolean(editing) && JSON.stringify(editing) !== saved);

  async function refresh() {
    setItems(await listJobs());
  }

  useEffect(() => {
    refresh().catch(() => setNotice({ tone: "error", text: "Jobs could not be loaded." }));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Jobs</h1>
          <p className="mt-2 text-sm text-muted">Publish openings on the Careers page. Drafts stay hidden.</p>
        </div>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => {
            const next: JobOpening = {
              id: `new-${Date.now()}`,
              slug: "",
              title: "",
              department: "",
              location: "Singapore",
              employmentType: "Full-time",
              descriptionHtml: "<p></p>",
              status: "draft",
              sortOrder: items.length + 1,
              titleZh: "",
              departmentZh: "",
              locationZh: "",
              employmentTypeZh: "",
              descriptionHtmlZh: "",
            };
            setEditing(next);
            setSaved(JSON.stringify(next));
          }}
        >
          Add job
        </button>
      </div>
      <NoticeBanner notice={notice} />
      {editing ? (
        <section className="space-y-4 rounded-[28px] bg-white p-5">
          <LanguageTabs value={lang} onChange={setLang} />
          <p className="text-sm text-muted">Chinese is optional. Empty Chinese fields fall back to English on the website.</p>
          {lang === "en" ? (
            <>
          <Field label="Job title" hint="For example Platform engineer." value={editing.title} onChange={(title) => setEditing({ ...editing, title })} />
          <Field label="Team" hint="For example Engineering or Business." value={editing.department} onChange={(department) => setEditing({ ...editing, department })} />
          <Field label="Location" hint="For example Singapore, or Remote." value={editing.location} onChange={(location) => setEditing({ ...editing, location })} />
          <Field label="Job type" hint="For example Full-time or Contract." value={editing.employmentType} onChange={(employmentType) => setEditing({ ...editing, employmentType })} />
          <VisualEditor label="Job description" value={editing.descriptionHtml} onChange={(descriptionHtml) => setEditing({ ...editing, descriptionHtml })} />
            </>
          ) : (
            <>
          <Field label="Chinese job title" hint="Optional. Shown when a visitor chooses 中文." value={editing.titleZh} onChange={(titleZh) => setEditing({ ...editing, titleZh })} />
          <Field label="Chinese team" hint="Optional. For example 工程." value={editing.departmentZh} onChange={(departmentZh) => setEditing({ ...editing, departmentZh })} />
          <Field label="Chinese location" hint="Optional. For example 新加坡." value={editing.locationZh} onChange={(locationZh) => setEditing({ ...editing, locationZh })} />
          <Field label="Chinese job type" hint="Optional. For example 全职." value={editing.employmentTypeZh} onChange={(employmentTypeZh) => setEditing({ ...editing, employmentTypeZh })} />
          <VisualEditor label="Chinese job description" value={editing.descriptionHtmlZh || "<p></p>"} onChange={(descriptionHtmlZh) => setEditing({ ...editing, descriptionHtmlZh })} />
            </>
          )}
          <label className="block text-sm font-semibold">
            Visibility
            <select className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value === "published" ? "published" : "draft" })}>
              <option value="draft">Draft — hidden from visitors</option>
              <option value="published">Published — visible on the Careers page</option>
            </select>
          </label>
          <div className="rounded-[24px] bg-paper p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Live preview</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">{(lang === "zh" ? editing.titleZh : editing.title) || "Job title"}</h2>
            <p className="mt-2 text-sm text-muted">
              {lang === "zh" ? editing.departmentZh || editing.department : editing.department} · {lang === "zh" ? editing.locationZh || editing.location : editing.location} · {lang === "zh" ? editing.employmentTypeZh || editing.employmentType : editing.employmentType}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-dark"
              onClick={async () => {
                if (!editing.title.trim()) {
                  setNotice({ tone: "error", text: "Please add a job title." });
                  return;
                }
                try {
                  await saveJob({ ...editing, slug: editing.slug || slugify(editing.title) });
                  setEditing(null);
                  setNotice({ tone: "success", text: "Job saved." });
                  await refresh();
                } catch {
                  setNotice({ tone: "error", text: "The job could not be saved." });
                }
              }}
            >
              Save
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>
              Cancel
            </button>
            <Link href="/careers" className="btn btn-outline" target="_blank">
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
            <p className="mt-2 text-sm text-muted">
              {item.department} · {item.location} · {item.employmentType}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-dark" onClick={() => { setEditing(item); setSaved(JSON.stringify(item)); }}>
                Edit
              </button>
              <Link href="/careers" className="btn btn-outline" target="_blank">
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
        title={pending?.title || "this job"}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (!pending) return;
          await deleteJob(pending.id);
          setPending(null);
          setNotice({ tone: "success", text: "Job deleted." });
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
