import { en, type Messages } from "@/messages/en";
import { zh } from "@/messages/zh";
import type { Locale } from "@/lib/locale";

export type { Messages };

export function getMessages(locale: Locale): Messages {
  return locale === "zh" ? zh : en;
}

export function formatMessage(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
