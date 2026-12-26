"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { hasSupabasePublicConfig } from "@/lib/supabase/env";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const preview = !hasSupabasePublicConfig();
  const [ready, setReady] = useState(preview || pathname === "/admin/login");
  const [email, setEmail] = useState("");
  const [blocked, setBlocked] = useState("");

  useEffect(() => {
    if (preview || pathname === "/admin/login") {
      setReady(true);
      return;
    }

    const supabase = createBrowserSupabase();
    if (!supabase) {
      setReady(true);
      return;
    }

    let cancelled = false;
    supabase.auth.getUser().then(async ({ data }) => {
      if (cancelled) return;
      if (!data.user) {
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        return;
      }
      const { data: admin } = await supabase.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
      if (!admin) {
        setBlocked("This account is signed in, but it has not been given website admin access yet.");
        setReady(true);
        return;
      }
      setEmail(data.user.email ?? "");
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [pathname, preview, router]);

  if (pathname === "/admin/login") return <>{children}</>;

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f1ea] text-sm text-muted">
        Opening the website admin…
      </div>
    );
  }

  if (blocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f1ea] px-4">
        <div className="max-w-lg rounded-[28px] bg-white p-6">
          <h1 className="font-display text-2xl font-semibold">Admin access needed</h1>
          <p className="mt-3 text-sm leading-6 text-muted">{blocked}</p>
        </div>
      </div>
    );
  }

  return (
    <AdminShell preview={preview} email={email}>
      <div id="main">
      {preview ? (
        <div className="mb-5 rounded-2xl bg-[#fff4cc] px-4 py-3 text-sm leading-6 text-[#6b5300]">
          You are in preview mode because the website database is not connected on this copy of the site. You can try the
          screens, but changes will not appear on the public website until Supabase is connected.
        </div>
      ) : null}
      {children}
      </div>
    </AdminShell>
  );
}
