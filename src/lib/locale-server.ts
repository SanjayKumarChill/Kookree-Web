import { cookies, headers } from "next/headers";
import { isLocale, LOCALE_COOKIE, type Locale } from "@/lib/locale";

export async function getLocale(): Promise<Locale> {
  const header = (await headers()).get("x-kookree-locale");
  if (isLocale(header)) return header;
  const cookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  return cookie === "zh" ? "zh" : "en";
}
