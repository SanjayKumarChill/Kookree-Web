import type { Locale } from "@/lib/locale";

/** Industry solution pages were merged into /platform. */
export const solutions: never[] = [];

export function getSolutions(locale: Locale) {
  void locale;
  return solutions;
}
