"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  return (
    <section className="ambient min-h-[70vh] px-6 pb-20 pt-36 text-white">
      <div className="container-site max-w-xl">
        <p className="eyebrow eyebrow-dark">{t.error.eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">{t.error.title}</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">{t.error.body}</p>
        <div className="mt-6 flex gap-3">
          <button type="button" className="btn btn-primary" onClick={reset}>
            {t.error.retry}
          </button>
          <Link href="/" className="btn btn-ghost">
            {t.error.home}
          </Link>
        </div>
      </div>
    </section>
  );
}
