"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/locale-provider";
import { getSolutions } from "@/lib/solutions";

export function IndustrySwitcher() {
  const { locale, t } = useI18n();
  const featured = getSolutions(locale).filter((item) =>
    ["security", "defence", "aviation", "healthcare", "retail", "facilities"].includes(item.id),
  );
  const [active, setActive] = useState(0);
  const current = featured[active] ?? featured[0];

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[280px_1fr]">
      <div className="min-w-0">
        <p className="mb-2 text-sm text-muted lg:hidden">{t.industry.swipe}</p>
        <div className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:flex-col">
          {featured.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm font-medium ${
                active === index ? "border-charcoal bg-charcoal text-white" : "border-black/10 bg-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="card-light min-w-0 rounded-[28px] p-6">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">{current.name}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{current.pain}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {current.queries.map((query) => (
            <span key={query} className="rounded-full bg-paper-2 px-3 py-2 text-xs font-medium">
              “{query}”
            </span>
          ))}
        </div>
        <ul className="mt-5 space-y-2 text-sm text-charcoal">
          {current.outcomes.map((outcome) => (
            <li key={outcome}>• {outcome}</li>
          ))}
        </ul>
        <Link href={`/solutions#${current.id}`} className="btn btn-dark mt-6">
          {t.industry.detail}
        </Link>
      </div>
    </div>
  );
}
