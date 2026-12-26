"use client";

import { useEffect } from "react";

export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>
        Company website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
      </label>
    </div>
  );
}

export function TurnstileField({ onToken }: { onToken: (token: string) => void }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) return;
    const existing = document.querySelector("script[data-kookree-turnstile]");
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.dataset.kookreeTurnstile = "true";
      document.body.appendChild(script);
    }
    (window as unknown as { kookreeTurnstile?: (token: string) => void }).kookreeTurnstile = onToken;
  }, [onToken, siteKey]);

  if (!siteKey) return null;

  return <div className="cf-turnstile mt-4" data-sitekey={siteKey} data-callback="kookreeTurnstile" />;
}
