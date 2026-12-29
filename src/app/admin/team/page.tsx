"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { ImageDrop } from "@/components/admin/image-drop";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import { deleteTeamMember, isPreviewMode, listTeam, reorderTeam, saveTeamMember } from "@/lib/admin-data";
import type { TeamMember } from "@/lib/content";

export default function AdminTeamPage() {
  const [items, setItems] = useState<TeamMember[]>([]);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState<TeamMember | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  useUnsavedWarning(Boolean(editing) && JSON.stringify(editing) !== saved);

  async function refresh() {
    setItems(await listTeam());
  }

  useEffect(() => {
    refresh().catch(() => setNotice({ tone: "error", text: "Team members could not be loaded." }));
  }, []);

  async function onDrop(targetId: string) {
    if (!dragId || dragId === targetId) return;
    const next = [...items];
    const from = next.findIndex((item) => item.id === dragId);
    const to = next.findIndex((item) => item.id === targetId);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    setDragId(null);
    await reorderTeam(next);
    setNotice({ tone: "success", text: "Team order updated." });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Team</h1>
          <p className="mt-2 text-sm text-muted">These people appear on the Company page. Drag to change the order.</p>
        </div>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => {
            const next = { id: `new-${Date.now()}`, name: "", role: "", bio: "", photoUrl: "", sortOrder: items.length + 1, roleZh: "", bioZh: "" };
            setEditing(next);
            setSaved(JSON.stringify(next));
          }}
        >
          Add team member
        </button>
      </div>
      <NoticeBanner notice={notice} />
      {editing ? (
        <section className="grid gap-5 rounded-[28px] bg-white p-5 xl:grid-cols-2">
          <div className="space-y-4">
            <LanguageTabs value={lang} onChange={setLang} />
            <p className="text-sm text-muted">Chinese is optional. Empty Chinese fields fall back to English on the website.</p>
            <Field label="Name" hint="Full name as it should appear on the website." value={editing.name} onChange={(name) => setEditing({ ...editing, name })} />
            {lang === "en" ? (
              <>
            <Field label="Role" hint="Use a title Kookree has published, such as Co-founder." value={editing.role} onChange={(role) => setEditing({ ...editing, role })} />
            <label className="block text-sm font-semibold">
              Short bio
              <span className="mt-1 block text-sm font-normal text-muted">Two or three sentences is enough.</span>
              <textarea value={editing.bio} onChange={(event) => setEditing({ ...editing, bio: event.target.value })} rows={4} className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal" />
            </label>
              </>
            ) : (
              <>
            <Field label="Chinese role" hint="Optional. For example 首席执行官." value={editing.roleZh} onChange={(roleZh) => setEditing({ ...editing, roleZh })} />
            <label className="block text-sm font-semibold">
              Chinese short bio
              <span className="mt-1 block text-sm font-normal text-muted">Optional. Shown when a visitor chooses 中文.</span>
              <textarea value={editing.bioZh} onChange={(event) => setEditing({ ...editing, bioZh: event.target.value })} rows={4} className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal" />
            </label>
              </>
            )}
            <ImageDrop label="Photo" hint="Optional. A clear headshot works best." value={editing.photoUrl} preview={isPreviewMode()} onChange={(photoUrl) => setEditing({ ...editing, photoUrl })} />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-dark"
                onClick={async () => {
                  if (!editing.name.trim() || !editing.role.trim()) {
                    setNotice({ tone: "error", text: "Please add a name and role." });
                    return;
                  }
                  try {
                    await saveTeamMember(editing);
                    setEditing(null);
                    setNotice({ tone: "success", text: "Team member saved." });
                    await refresh();
                  } catch {
                    setNotice({ tone: "error", text: "The team member could not be saved." });
                  }
                }}
              >
                Save
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>
                Cancel
              </button>
              <Link href="/company#team" className="btn btn-outline" target="_blank">
                View on site
              </Link>
            </div>
          </div>
          <aside className="rounded-[24px] bg-paper p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Live preview</p>
            {editing.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={editing.photoUrl} alt="" className="mt-4 h-24 w-24 rounded-full object-cover" />
            ) : null}
            <h2 className="mt-4 font-display text-2xl font-semibold">{editing.name || "Name"}</h2>
            <p className="mt-1 text-sm font-medium text-periwinkle">{(lang === "zh" ? editing.roleZh : editing.role) || "Role"}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{(lang === "zh" ? editing.bioZh : editing.bio) || "The short bio will appear here."}</p>
          </aside>
        </section>
      ) : null}
      <div className="space-y-3">
        {items.map((item, index) => (
          <article
            key={item.id}
            draggable
            onDragStart={() => setDragId(item.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => void onDrop(item.id)}
            className="flex flex-wrap items-center gap-4 rounded-[24px] bg-white p-4"
          >
            <span className="cursor-grab text-sm text-muted">⋮⋮</span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-muted">{item.role}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  if (index === 0) return;
                  const next = [...items];
                  [next[index - 1], next[index]] = [next[index], next[index - 1]];
                  setItems(next);
                  void reorderTeam(next);
                }}
              >
                Move up
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  if (index === items.length - 1) return;
                  const next = [...items];
                  [next[index + 1], next[index]] = [next[index], next[index + 1]];
                  setItems(next);
                  void reorderTeam(next);
                }}
              >
                Move down
              </button>
              <button type="button" className="btn btn-dark" onClick={() => { setEditing(item); setSaved(JSON.stringify(item)); }}>
                Edit
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setPending(item)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
      <ConfirmDelete
        open={Boolean(pending)}
        title={pending?.name || "this team member"}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (!pending) return;
          await deleteTeamMember(pending.id);
          setPending(null);
          setNotice({ tone: "success", text: "Team member deleted." });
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
