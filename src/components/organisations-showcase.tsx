"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useI18n } from "@/components/locale-provider";
import { organisations as fallbackOrganisations, type Organisation } from "@/lib/organisations";

export function OrganisationsShowcase({ organisations = fallbackOrganisations }: { organisations?: Organisation[] }) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(organisations[0]?.slug ?? "");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const nodes = organisations
      .map((org) => document.getElementById(org.slug))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [organisations]);

  const activeIndex = useMemo(
    () => Math.max(0, organisations.findIndex((org) => org.slug === active)),
    [active, organisations],
  );

  return (
    <div ref={pageRef} className="relative bg-paper">
      <div className="sticky top-[72px] z-30 border-b border-black/8 bg-paper/90 backdrop-blur-xl lg:hidden">
        <div className="container-site flex gap-2 overflow-x-auto py-3">
          {organisations.map((org, index) => (
            <a
              key={org.slug}
              href={`#${org.slug}`}
              className={`shrink-0 rounded-full border px-3 py-2 text-xs font-semibold ${
                active === org.slug ? "border-charcoal bg-charcoal text-white" : "border-black/10 bg-white text-charcoal"
              }`}
            >
              {String(index + 1).padStart(2, "0")} {org.shortName}
            </a>
          ))}
        </div>
      </div>

      <div className="container-site grid gap-8 py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{t.organisations.progress}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mist">
              <motion.div className="h-full rounded-full bg-periwinkle" style={{ width: reduceMotion ? "100%" : progressWidth }} />
            </div>
            <p className="mt-3 text-sm text-muted">
              {String(activeIndex + 1).padStart(2, "0")} / {String(organisations.length).padStart(2, "0")}
            </p>
            <nav className="mt-5 max-h-[calc(100vh-220px)] space-y-1 overflow-y-auto pr-2" aria-label={t.organisations.chapters}>
              {organisations.map((org, index) => (
                <a
                  key={org.slug}
                  href={`#${org.slug}`}
                  className={`flex items-center gap-3 rounded-2xl px-2 py-2 ${
                    active === org.slug ? "bg-white shadow-sm" : "hover:bg-white/70"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      org.logoTone === "light" ? "bg-[#1a1d21]" : "bg-white"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={org.logo} alt="" className="max-h-6 w-auto max-w-[28px] object-contain" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                    <span className="block truncate text-sm font-medium text-charcoal">{org.shortName}</span>
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="relative min-w-0">
          <div className="absolute bottom-8 left-4 top-8 hidden w-px bg-mist md:block" aria-hidden="true" />
          <div className="space-y-8">
            {organisations.map((org, index) => (
              <motion.section
                key={org.slug}
                id={org.slug}
                className="scroll-mt-36"
                initial={reduceMotion ? false : { opacity: 0.72, y: 28, scale: 0.99 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <article
                  className={`relative overflow-hidden rounded-[32px] border p-6 sm:p-8 ${
                    index % 2 === 0 ? "border-black/8 bg-white" : "border-white/10 bg-ink text-white"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`flex h-20 min-w-20 items-center justify-center rounded-2xl px-4 ${
                          org.logoTone === "light" ? "bg-[#111318]" : index % 2 === 0 ? "bg-[#f7f5f0]" : "bg-white"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={org.logo} alt={org.logoAlt} className="max-h-12 w-auto max-w-[180px] object-contain" />
                      </span>
                      {org.crest ? (
                        <span className="flex h-20 items-center justify-center rounded-2xl bg-white px-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={org.crest} alt={org.crestAlt ?? ""} className="max-h-14 w-auto object-contain" />
                        </span>
                      ) : null}
                    </div>
                    <p className={`text-sm font-semibold ${index % 2 === 0 ? "text-periwinkle" : "text-bird"}`}>
                      {String(index + 1).padStart(2, "0")} / {String(organisations.length).padStart(2, "0")}
                    </p>
                  </div>
                  <p
                    className={`mt-5 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      index % 2 === 0 ? "bg-paper-2 text-charcoal" : "bg-white/10 text-white/80"
                    }`}
                  >
                    {org.sector}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em]">{org.name}</h2>
                  <p className={`mt-4 max-w-3xl text-sm leading-7 sm:text-base ${index % 2 === 0 ? "text-muted" : "text-white/72"}`}>
                    {org.paragraph}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {org.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                          index % 2 === 0 ? "bg-paper text-charcoal" : "bg-white/8 text-white/80"
                        }`}
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.section>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-dark">
              {t.organisations.book}
            </Link>
            <Link href="/customers" className="btn btn-outline">
              {t.organisations.milestones}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
