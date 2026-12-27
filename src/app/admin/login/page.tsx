"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Logo } from "@/components/logo";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { hasSupabasePublicConfig } from "@/lib/supabase/env";

export default function AdminLoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const connected = hasSupabasePublicConfig();

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!connected) {
      router.push("/admin");
      return;
    }
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    const trimmed = username.trim();
    const email = trimmed.includes("@") ? trimmed : `${trimmed}@admin.kookree.local`;
    setBusy(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (signInError) {
      setError("That username, email, or password was not recognised. Please try again.");
      return;
    }
    router.push(params.get("next") || "/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 py-10 text-white">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[28px] bg-white p-6 text-charcoal">
        <Logo />
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em]">Website admin</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Sign in to update blog posts, customers, jobs, team members, and enquiries.
        </p>
        {!connected ? (
          <p className="mt-4 rounded-2xl bg-[#fff4cc] px-4 py-3 text-sm leading-6 text-[#6b5300]">
            The database is not connected on this copy of the site yet. You can open a preview of the admin screens
            without signing in.
          </p>
        ) : null}
        <label className="mt-5 block text-sm font-semibold" htmlFor="username">
          Username or email
          <span className="mt-1 block text-sm font-normal text-muted">用户名或邮箱</span>
          <input
            id="username"
            type="text"
            inputMode="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm"
            required={connected}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold" htmlFor="password">
          Password
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm"
            required={connected}
          />
        </label>
        {error ? <p className="mt-3 text-sm text-ember">{error}</p> : null}
        <button type="submit" className="btn btn-dark mt-6 w-full" disabled={busy}>
          {connected ? (busy ? "Signing in…" : "Sign in") : "Open preview"}
        </button>
      </form>
    </div>
  );
}
