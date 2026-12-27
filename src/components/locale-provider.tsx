"use client";

import { createContext, useContext, useMemo } from "react";
import { getMessages, type Messages } from "@/messages";
import type { Locale } from "@/lib/locale";

const LocaleContext = createContext<{ locale: Locale; t: Messages }>({
  locale: "en",
  t: getMessages("en"),
});

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, t: getMessages(locale) }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  return useContext(LocaleContext);
}
