import { siteUrl } from "@/lib/supabase/env";

export type Locale = "en" | "zh";

export const LOCALE_COOKIE = "kookree-lang";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "zh";
}

export function htmlLang(locale: Locale) {
  return locale === "zh" ? "zh-Hans" : "en-SG";
}

export function localizedPath(path: string, locale: Locale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === "zh" ? `${clean}${clean.includes("?") ? "&" : "?"}lang=zh` : clean;
}

export function languageAlternates(path: string, locale: Locale = "en") {
  const base = siteUrl();
  const clean = path === "/" ? "" : path;
  const english = `${base}${clean || "/"}`;
  const chinese = `${english}?lang=zh`;
  return {
    canonical: locale === "zh" ? chinese : english,
    languages: {
      "en-SG": english,
      "zh-Hans": chinese,
      "x-default": english,
    },
  };
}

export function localizedAddress(address: string, locale: Locale) {
  if (locale !== "zh") return address;
  return address.replaceAll("Singapore", "新加坡");
}

export function pickText(locale: Locale, english: string, chinese?: string | null) {
  if (locale === "zh" && chinese && chinese.trim()) return chinese;
  return english;
}
