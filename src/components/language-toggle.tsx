"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

export function useLocale() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("kookree-lang");
    if (stored === "zh" || stored === "en") setLocale(stored);
  }, []);

  function toggle() {
    const next = locale === "en" ? "zh" : "en";
    window.localStorage.setItem("kookree-lang", next);
    document.cookie = `kookree-lang=${next}; path=/; max-age=31536000`;
    setLocale(next);
    window.location.reload();
  }

  return { locale, toggle };
}

export function LanguageToggle() {
  const { locale, toggle } = useLocale();
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-3 text-sm font-semibold text-white"
      aria-label={locale === "en" ? "Switch to Simplified Chinese" : "Switch to English"}
    >
      {locale === "en" ? "中文" : "EN"}
    </button>
  );
}
