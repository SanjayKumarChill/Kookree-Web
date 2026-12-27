"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { ImageDrop } from "@/components/admin/image-drop";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import {
  deleteOrganisation,
  isPreviewMode,
  listOrganisations,
  reorderOrganisations,
  saveOrganisation,
  type AdminOrganisation,
} from "@/lib/admin-data";
import { slugify } from "@/lib/sanitize";

export default function AdminCustomersPage() {
  const [items, setItems] = useState<AdminOrganisation[]>([]);
  const [editing, setEditing] = useState<AdminOrganisation | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState<AdminOrganisation | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  const dirty = Boolean(editing) && JSON.stringify(editing) !== saved;
  useUnsavedWarning(dirty);

  async function refresh() {
    setItems(await listOrganisations());
  }

  useEffect(() => {
    refresh().catch(() => setNotice({ tone: "error", text: "Customers could not be loaded." }));
  }, []);

  async function persist() {
    if (!editing) return;
    if (!editing.name.trim()) {
      setNotice({ tone: "error", text: "Please add the organisation name." });
      return;
    }
    try {
      await saveOrganisation({ ...editing, slug: editing.slug || slugify(editing.name) });
      setNotice({ tone: "success", text: "Customer saved." });
      setEditing(null);
      await refresh();
    } catch {
      setNotice({ tone: "error", text: "The customer could not be saved." });
    }
  }

  async function onDrop(targetId: string) {
    if (!dragId || dragId === targetId) return;
    const next = [...items];
    const from = next.findIndex((item) => item.id === dragId);
    const to = next.findIndex((item) => item.id === targetId);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    setDragId(null);
    try {
      await reorderOrganisations(next);
      setNotice({ tone: "success", text: "Customer order updated." });
    } catch {
      setNotice({ tone: "error", text: "The new order could not be saved." });
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Customers</h1>
          <p className="mt-2 text-sm text-muted">Drag a row to change the order shown on the website. On a phone, use Move up and Move down.</p>
        </div>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => {
            const next: AdminOrganisation = {
              id: `new-${Date.now()}`,
              slug: "",
              name: "",
              shortName: "",
              sector: "",
              logoUrl: "",
              crestUrl: "",
              logoTone: "dark",
              paragraph: "",
              websiteUrl: "",
              capabilities: [],
              sortOrder: items.length + 1,
              published: true,
              nameZh: "",
              shortNameZh: "",
              sectorZh: "",
              paragraphZh: "",
              capabilitiesZh: [],
            };
            setEditing(next);
            setSaved(JSON.stringify(next));
          }}
        >
          Add customer
        </button>
      </div>
      <NoticeBanner notice={notice} />

      {editing ? (
        <section className="grid gap-5 rounded-[28px] bg-white p-5 xl:grid-cols-2">
          <div className="space-y-4">
            <LanguageTabs value={lang} onChange={setLang} />
            <p className="text-sm text-muted">Chinese is optional. Empty Chinese fields fall back to English on the website.</p>
            {lang === "en" ? (
              <>
            <Field label="Organisation name" hint="The full public name." value={editing.name} onChange={(name) => setEditing({ ...editing, name, shortName: editing.shortName || name })} />
            <Field label="Short name" hint="Used in the chapter menu, for example RSN." value={editing.shortName} onChange={(shortName) => setEditing({ ...editing, shortName })} />
            <Field label="Sector" hint="For example Aviation, or Defence and maritime." value={editing.sector} onChange={(sector) => setEditing({ ...editing, sector })} />
            <Field label="Website link" hint="Optional. A public page for this organisation." value={editing.websiteUrl} onChange={(websiteUrl) => setEditing({ ...editing, websiteUrl })} />
            <label className="block text-sm font-semibold">
              Description
              <span className="mt-1 block text-sm font-normal text-muted">A factual paragraph shown on the Organisations page.</span>
              <textarea
                value={editing.paragraph}
                onChange={(event) => setEditing({ ...editing, paragraph: event.target.value })}
                rows={6}
                className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal"
              />
            </label>
              </>
            ) : (
              <>
            <Field label="Chinese organisation name" hint="Optional. For example 星和 StarHub." value={editing.nameZh} onChange={(nameZh) => setEditing({ ...editing, nameZh })} />
            <Field label="Chinese short name" hint="Optional. Used in the Chinese chapter menu." value={editing.shortNameZh} onChange={(shortNameZh) => setEditing({ ...editing, shortNameZh })} />
            <Field label="Chinese sector" hint="Optional. For example 航空." value={editing.sectorZh} onChange={(sectorZh) => setEditing({ ...editing, sectorZh })} />
            <label className="block text-sm font-semibold">
              Chinese description
              <span className="mt-1 block text-sm font-normal text-muted">Optional paragraph shown when a visitor chooses 中文.</span>
              <textarea
                value={editing.paragraphZh}
                onChange={(event) => setEditing({ ...editing, paragraphZh: event.target.value })}
                rows={6}
                className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm font-normal"
              />
            </label>
            <Field
              label="Chinese capabilities"
              hint="Optional. Separate items with commas."
              value={editing.capabilitiesZh.join(", ")}
              onChange={(value) => setEditing({ ...editing, capabilitiesZh: value.split(",").map((item) => item.trim()).filter(Boolean) })}
            />
              </>
            )}
            <ImageDrop label="Logo" hint="Drop the organisation logo here." value={editing.logoUrl} preview={isPreviewMode()} onChange={(logoUrl) => setEditing({ ...editing, logoUrl })} />
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={editing.published} onChange={(event) => setEditing({ ...editing, published: event.target.checked })} />
              Show this customer on the website
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-dark" onClick={() => void persist()}>
                Save
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>
                Cancel
              </button>
              {editing.slug ? (
                <Link href={`/organisations#${editing.slug}`} className="btn btn-outline" target="_blank">
                  View on site
                </Link>
              ) : null}
            </div>
          </div>
          <aside className="rounded-[24px] bg-paper p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Live preview</p>
            {editing.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={editing.logoUrl} alt="" className="mt-4 max-h-16 w-auto object-contain" />
            ) : null}
            <h2 className="mt-4 font-display text-2xl font-semibold">{(lang === "zh" ? editing.nameZh : editing.name) || "Organisation name"}</h2>
            <p className="mt-2 text-sm text-muted">{lang === "zh" ? editing.sectorZh || editing.sector : editing.sector}</p>
            <p className="mt-3 text-sm leading-6">{(lang === "zh" ? editing.paragraphZh : editing.paragraph) || "The description will appear here."}</p>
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
            <span className="cursor-grab text-sm text-muted" aria-hidden="true">
              ⋮⋮
            </span>
            {item.logoUrl ? (
              <span className={`flex h-12 w-28 items-center justify-center rounded-xl px-2 ${item.logoTone === "light" ? "bg-[#1a1d21]" : "bg-[#f7f5f0]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.logoUrl} alt={`${item.name} logo`} className="max-h-8 w-auto max-w-full object-contain" />
              </span>
            ) : null}
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-muted">{item.sector}</p>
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
                  void reorderOrganisations(next);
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
                  void reorderOrganisations(next);
                }}
              >
                Move down
              </button>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  setEditing(item);
                  setSaved(JSON.stringify(item));
                }}
              >
                Edit
              </button>
              <Link href={`/organisations#${item.slug}`} className="btn btn-outline" target="_blank">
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
        title={pending?.name || "this customer"}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (!pending) return;
          await deleteOrganisation(pending.id);
          setPending(null);
          setNotice({ tone: "success", text: "Customer deleted." });
          await refresh();
        }}
      />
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
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm font-normal" />
    </label>
  );
}
