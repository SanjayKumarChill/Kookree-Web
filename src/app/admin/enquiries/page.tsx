"use client";

import { useEffect, useState } from "react";
import { NoticeBanner } from "@/components/admin/notice";
import { listEnquiries, updateEnquiryStatus, type Enquiry } from "@/lib/admin-data";

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  async function refresh() {
    setItems(await listEnquiries());
  }

  useEffect(() => {
    refresh().catch(() => setNotice({ tone: "error", text: "Enquiries could not be loaded." }));
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Enquiries</h1>
        <p className="mt-2 text-sm text-muted">Contact messages sent from the website. Earlier records stay in this inbox.</p>
      </div>
      <NoticeBanner notice={notice} />
      <div className="space-y-3">
        {items.length === 0 ? <p className="rounded-[24px] bg-white p-5 text-sm text-muted">No enquiries yet.</p> : null}
        {items.map((item) => (
          <article key={item.id} className="rounded-[24px] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">
                  {item.status === "new" ? "New" : item.status === "contacted" ? "Contacted" : "Closed"} · {labelKind(item.kind)}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold">{item.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {item.email}
                  {item.company ? ` · ${item.company}` : ""}
                </p>
              </div>
              <p className="text-sm text-muted">{new Date(item.createdAt).toLocaleString("en-SG")}</p>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6">{item.message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="btn btn-dark" href={`mailto:${item.email}`}>
                Reply by email
              </a>
              {(["new", "contacted", "closed"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className="btn btn-outline"
                  onClick={async () => {
                    try {
                      await updateEnquiryStatus(item.id, status);
                      setNotice({ tone: "success", text: "Enquiry status updated." });
                      await refresh();
                    } catch {
                      setNotice({ tone: "error", text: "The status could not be updated." });
                    }
                  }}
                >
                  Mark {status === "new" ? "new" : status}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function labelKind(kind: string) {
  if (kind === "demo") return "Earlier demo request";
  if (kind === "careers") return "Careers";
  return "Contact message";
}
