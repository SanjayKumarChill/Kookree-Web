"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";

export function HomeHeroCopy() {
  const { t } = useI18n();

  return (
    <div className="max-w-3xl">
      <p className="eyebrow eyebrow-dark">{t.home.eyebrow}</p>
      <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">{t.home.title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">{t.home.body}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/contact" className="btn btn-primary">
          {t.home.contact}
        </Link>
        <Link href="/#illustration" className="btn btn-ghost">
          {t.home.tryDemo}
        </Link>
      </div>
      <p className="mt-6 text-sm text-white/60">{t.home.awardLine}</p>
    </div>
  );
}
