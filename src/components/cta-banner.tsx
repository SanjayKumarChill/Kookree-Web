"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";

export function CtaBanner({ title, body, showIllustration = true }: { title?: string; body?: string; showIllustration?: boolean }) {
  const { t } = useI18n();

  return (
    <section className="bg-paper py-16">
      <div className="container-site overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="eyebrow eyebrow-dark">{t.cta.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title ?? t.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">{body ?? t.cta.body}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact" className="btn btn-primary">
              {t.cta.contact}
            </Link>
            {showIllustration ? (
              <Link href="/#illustration" className="btn btn-ghost">
                {t.cta.tryDemo}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
