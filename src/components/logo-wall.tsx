"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";
import { organisations as fallbackOrganisations, type Organisation } from "@/lib/organisations";

export function LogoWall({ organisations = fallbackOrganisations }: { organisations?: Organisation[] }) {
  const { t } = useI18n();
  const loop = [...organisations, ...organisations];

  return (
    <div>
      <div className="logo-marquee" aria-hidden="true">
        <div className="logo-marquee-track">
          {loop.map((org, index) => (
            <span
              key={`${org.slug}-${index}`}
              className={`logo-marquee-item ${org.logoTone === "light" ? "bg-[#1a1d21]" : "bg-white"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={org.logo} alt={org.logoAlt} className="max-h-10 w-auto max-w-[148px] object-contain" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {organisations.map((org) => (
          <Link
            key={org.slug}
            href={`/organisations#${org.slug}`}
            className="logo-card group relative flex min-h-[148px] flex-col items-center justify-center overflow-hidden rounded-[24px] border border-black/8 bg-white px-4 py-5 text-center shadow-[0_10px_30px_rgba(26,29,33,0.04)]"
          >
            <span
              className={`flex h-[72px] w-full items-center justify-center rounded-2xl px-3 ${
                org.logoTone === "light" ? "bg-[#1a1d21]" : "bg-[#f7f5f0]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={org.logo}
                alt={org.logoAlt}
                className="logo-card-image max-h-12 w-auto max-w-[86%] object-contain"
              />
            </span>
            <span className="logo-card-meta mt-3">
              <span className="block font-display text-sm font-semibold tracking-[-0.02em] text-charcoal">{org.name}</span>
              <span className="mt-1 block text-xs text-muted">{org.sector}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link href="/organisations" className="btn btn-dark">
          {t.logos.explore}
        </Link>
      </div>
    </div>
  );
}
