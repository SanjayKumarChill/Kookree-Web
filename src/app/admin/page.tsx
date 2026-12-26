"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { listEnquiries, listJobs, listPosts } from "@/lib/admin-data";

const cards = [
  { href: "/admin/blog", title: "Blog", body: "Write and publish articles for the website." },
  { href: "/admin/customers", title: "Customers", body: "Update organisation logos, order, and descriptions." },
  { href: "/admin/stories", title: "Stories", body: "Edit public customer stories and milestones." },
  { href: "/admin/jobs", title: "Jobs", body: "Add or close job openings." },
  { href: "/admin/team", title: "Team", body: "Update names, roles, photos, and short bios." },
  { href: "/admin/enquiries", title: "Enquiries", body: "Read demo and contact requests, then mark them as handled." },
  { href: "/admin/settings", title: "Settings", body: "Change contact details, booking link, and headline figures." },
];

export default function AdminHomePage() {
  const [counts, setCounts] = useState({ posts: 0, jobs: 0, enquiries: 0 });

  useEffect(() => {
    Promise.all([listPosts(), listJobs(), listEnquiries()])
      .then(([posts, jobs, enquiries]) => {
        setCounts({
          posts: posts.length,
          jobs: jobs.filter((job) => job.status === "published").length,
          enquiries: enquiries.filter((item) => item.status === "new").length,
        });
      })
      .catch(() => undefined);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-periwinkle">Welcome</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em]">Manage the Kookree website</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Use the menu to edit content. Save when you are happy with a change, then use “View on site” to check the public
          page. Drafts stay hidden from visitors until you publish them.
        </p>
      </div>

      <section className="rounded-[28px] bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold">How to use this admin</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">
          <li>Choose a section from the menu, such as Blog or Customers.</li>
          <li>Press Add to create something new, or Edit to change an existing item.</li>
          <li>Fill in the form. Helpful notes sit under each field.</li>
          <li>Press Save. You will see a message confirming the change.</li>
          <li>If you try to leave with unsaved changes, the page will warn you first.</li>
        </ol>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Blog posts" value={counts.posts} />
        <Stat label="Open jobs" value={counts.jobs} />
        <Stat label="New enquiries" value={counts.enquiries} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{card.body}</p>
            <span className="mt-4 inline-flex text-sm font-semibold text-periwinkle">Open {card.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[24px] bg-ink p-5 text-white">
      <p className="text-sm text-white/65">{label}</p>
      <p className="mt-2 font-display text-4xl font-semibold">{value}</p>
    </div>
  );
}
