import type { Metadata } from "next";
import { getLocale } from "@/lib/locale-server";

export async function localizedMetadata(_path: string, title: string, description: string): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_SG",
    },
  };
}
