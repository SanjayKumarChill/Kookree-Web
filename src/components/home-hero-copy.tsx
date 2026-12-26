"use client";

import Link from "next/link";
import { useLocale } from "@/components/language-toggle";
import { copy } from "@/lib/i18n";

export function HomeHeroCopy() {
  const { locale } = useLocale();
  const text = copy[locale];

  return (
    <div className="max-w-3xl">
      <p className="eyebrow eyebrow-dark">{text.heroEyebrow}</p>
      <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">{text.heroTitle}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">{text.heroBody}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/contact" className="btn btn-primary">
          {text.bookDemo}
        </Link>
        <Link href="/#demo" className="btn btn-ghost">
          {text.tryDemo}
        </Link>
      </div>
      <p className="mt-6 text-sm text-white/60">4× IMDA OIP Winner · Singapore enterprise and defence ready</p>
    </div>
  );
}
