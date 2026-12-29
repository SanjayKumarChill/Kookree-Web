"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { useI18n } from "@/components/locale-provider";
import { Logo } from "@/components/logo";
import { nav } from "@/lib/site";

const navKeys = {
  "/platform": "platform",
  "/solutions": "solutions",
  "/technology": "technology",
  "/security": "security",
  "/customers": "customers",
  "/organisations": "organisations",
  "/blog": "blog",
  "/company": "company",
} as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0d11]/94 backdrop-blur-xl">
      <div className="container-site flex h-[72px] min-w-0 items-center justify-between gap-3">
        <Logo tone="dark" />
        <nav className="hidden items-center gap-5 lg:flex" aria-label={t.nav.platform}>
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const key = navKeys[item.href as keyof typeof navKeys];
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13.5px] font-medium tracking-[-0.01em] ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {t.nav[key]}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Suspense fallback={<span className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-white">{t.language.switchTo}</span>}>
            <LanguageToggle />
          </Suspense>
          <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
            {t.nav.contactUs}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0b0d11] lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label={t.nav.openMenu}>
            {nav.map((item) => {
              const key = navKeys[item.href as keyof typeof navKeys];
              return (
                <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-white/85">
                  {t.nav[key]}
                </Link>
              );
            })}
            <Link href="/contact" className="rounded-xl px-3 py-3 text-white/85">
              {t.nav.contact}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
