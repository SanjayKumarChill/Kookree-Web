"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Menu, X } from "lucide-react";
import { LanguageToggle, useLocale } from "@/components/language-toggle";
import { Logo } from "@/components/logo";
import { copy } from "@/lib/i18n";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { locale } = useLocale();
  const labels = copy[locale];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0d11]/94 backdrop-blur-xl">
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <Logo tone="dark" />
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13.5px] font-medium tracking-[-0.01em] ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {labels.nav[item.href as keyof typeof labels.nav] ?? item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
            {labels.bookDemo}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0b0d11] lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-white/85">
                {labels.nav[item.href as keyof typeof labels.nav] ?? item.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-xl px-3 py-3 text-white/85">
              Contact
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
