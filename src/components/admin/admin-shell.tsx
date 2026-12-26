"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Briefcase,
  FileText,
  Home,
  Inbox,
  LogOut,
  Menu,
  Settings,
  Users,
  Building2,
  BookOpen,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const links = [
  { href: "/admin", label: "Home", icon: Home },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/customers", label: "Customers", icon: Building2 },
  { href: "/admin/stories", label: "Stories", icon: BookOpen },
  { href: "/admin/jobs", label: "Jobs", icon: Briefcase },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  children,
  preview,
  email,
}: {
  children: React.ReactNode;
  preview: boolean;
  email?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function signOut() {
    const supabase = createBrowserSupabase();
    await supabase?.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-charcoal">
      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-black/8 bg-ink text-white lg:min-h-screen lg:border-b-0 lg:border-r lg:border-white/10">
          <div className="flex items-center justify-between px-4 py-4">
            <Logo tone="dark" href="/admin" />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          <nav className={`${open ? "block" : "hidden"} px-3 pb-4 lg:block`} aria-label="Admin">
            <ul className="space-y-1">
              {links.map((item) => {
                const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-12 items-center gap-3 rounded-2xl px-3 text-sm font-semibold ${
                        active ? "bg-bird text-[#16130a]" : "text-white/80 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 space-y-2 px-1">
              <Link href="/" className="flex min-h-11 items-center text-sm text-white/70 hover:text-white">
                View website
              </Link>
              {preview ? (
                <p className="text-xs leading-5 text-white/55">Preview mode. Changes stay on this device until the database is connected.</p>
              ) : (
                <button type="button" onClick={signOut} className="flex min-h-11 items-center gap-2 text-sm text-white/70 hover:text-white">
                  <LogOut size={16} />
                  Sign out
                </button>
              )}
              {email ? <p className="text-xs text-white/45">{email}</p> : null}
            </div>
          </nav>
        </aside>
        <div className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
