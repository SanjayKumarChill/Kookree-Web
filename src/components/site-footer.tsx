"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";
import { Logo } from "@/components/logo";
import { localizedAddress } from "@/lib/locale";
import { company, footerNav } from "@/lib/site";

const footerKeys = {
  "/platform": "overview",
  "/platform#search": "search",
  "/platform#alerts": "alerts",
  "/platform#summaries": "summaries",
  "/platform#monitoring": "monitoring",
  "/platform#deploy": "deploy",
  "/solutions#security": "securitySol",
  "/solutions#government": "government",
  "/solutions#defence": "defence",
  "/solutions#aviation": "aviation",
  "/solutions#healthcare": "healthcare",
  "/solutions#retail": "retail",
  "/solutions#facilities": "facilities",
  "/company": "about",
  "/company#team": "leadership",
  "/careers": "careers",
  "/customers": "cases",
  "/organisations": "organisations",
  "/blog": "blog",
  "/contact": "contact",
  "/technology": "technology",
  "/security": "trust",
  "/privacy": "privacy",
  "/terms": "terms",
} as const;

export function SiteFooter({
  settings,
}: {
  settings?: {
    address: string;
    contactEmail: string;
    phone: string;
    phoneHref: string;
    linkedinUrl: string;
  };
}) {
  const { locale, t } = useI18n();
  const address = localizedAddress(settings?.address ?? company.address, locale);
  const email = settings?.contactEmail ?? company.email;
  const phone = settings?.phone ?? company.phone;
  const phoneHref = settings?.phoneHref ?? company.phoneHref;
  const linkedin = settings?.linkedinUrl ?? company.linkedin;

  return (
    <footer className="bg-ink text-white">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo tone="dark" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">{t.footer.blurb}</p>
          <p className="mt-5 text-sm leading-6 text-white/70">
            {address}
            <br />
            <a className="inline-flex min-h-11 items-center hover:text-white" href={`mailto:${email}`}>
              {email}
            </a>
            <br />
            <a className="inline-flex min-h-11 items-center hover:text-white" href={phoneHref}>
              {phone}
            </a>
          </p>
        </div>
        {Object.entries(footerNav).map(([heading, links]) => (
          <div key={heading}>
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              {t.footer.headings[heading as keyof typeof t.footer.headings]}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => {
                const key = footerKeys[link.href as keyof typeof footerKeys];
                return (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-white/65 hover:text-white">
                      {t.footer.links[key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2024 - 2026 {company.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">
              {t.footer.terms}
            </Link>
            <a href={linkedin} className="inline-flex min-h-11 items-center hover:text-white" rel="noreferrer" target="_blank">
              {t.footer.linkedin}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
