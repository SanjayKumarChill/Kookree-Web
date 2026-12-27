"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "@/components/locale-provider";

export function LanguageToggle() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function toggle() {
    const next = locale === "en" ? "zh" : "en";
    window.localStorage.setItem("kookree-lang", next);
    document.cookie = `kookree-lang=${next}; path=/; max-age=31536000; samesite=lax`;
    const params = new URLSearchParams(searchParams.toString());
    if (next === "zh") params.set("lang", "zh");
    else params.delete("lang");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-3 text-sm font-semibold text-white"
      aria-label={t.language.switchLabel}
    >
      {t.language.switchTo}
    </button>
  );
}
