import type { Metadata } from "next";
import Link from "next/link";
import { AlertBuilder } from "@/components/alert-builder";
import { Comparison } from "@/components/comparison";
import { CtaBanner } from "@/components/cta-banner";
import { HeroPreview } from "@/components/hero-preview";
import { HowItWorks } from "@/components/how-it-works";
import { IndustrySwitcher } from "@/components/industry-switcher";
import { LogoWall } from "@/components/logo-wall";
import { RoiCalculator } from "@/components/roi-calculator";
import { SearchPlayground } from "@/components/search-playground";
import { awards, metrics } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sensemaker Video Intelligence",
  description:
    "Kookree Sensemaker lets security, government, and enterprise teams search video in plain language, set real-time alerts, and review incidents without manual scrubbing.",
};

export default function HomePage() {
  return (
    <>
      <section className="ambient relative overflow-hidden pb-16 pt-28 text-white">
        <div className="grid-fade absolute inset-0" />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-dark">Sensemaker · Vision-language video intelligence</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              Find the moment. Understand the scene. Act while it still matters.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
              Sensemaker is Kookree’s VLM platform for intelligent video understanding. Search hours of footage with
              plain words, set alerts in a sentence, and keep the cameras you already run.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Book a Demo
              </Link>
              <Link href="/#demo" className="btn btn-ghost">
                Try Interactive Demo
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/60">
              4× IMDA OIP Winner · Singapore enterprise and defence ready
            </p>
          </div>
          <div className="mt-10">
            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-site">
          <p className="eyebrow">Trusted and used by</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em]">
            Organisations that cannot afford to miss a frame
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Real logos from the organisations publicly listed on kookree.ai. Select any mark to open its chapter.
          </p>
          <div className="mt-8">
            <LogoWall />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
              <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-bird">{metric.value}</p>
              <h2 className="mt-3 font-display text-xl font-semibold">{metric.label}</h2>
              <p className="mt-2 text-sm leading-6 text-white/65">{metric.note}</p>
            </div>
          ))}
        </div>
        <p className="container-site mt-4 text-xs text-white/45">
          Figures are based on Kookree benchmarks reported on kookree.ai.
        </p>
      </section>

      <section id="demo" className="scroll-mt-28 bg-ink pb-20 text-white">
        <div className="container-site">
          <SearchPlayground />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">How Sensemaker works</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            From existing cameras to an answer in four steps
          </h2>
          <div className="mt-8">
            <HowItWorks />
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20">
        <div className="container-site">
          <p className="eyebrow">Plain-language alerts</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Write the rule the way a supervisor would say it
          </h2>
          <div className="mt-8">
            <AlertBuilder />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">Why VLM</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Sensemaker compared with preset-only review
          </h2>
          <p className="mt-3 text-sm text-muted md:hidden">Swipe sideways to compare both columns.</p>
          <div className="mt-8 max-w-full overflow-x-auto pb-2">
            <Comparison />
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20">
        <div className="container-site">
          <p className="eyebrow">Estimated impact</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            ROI and time-saved calculator
          </h2>
          <div className="mt-8">
            <RoiCalculator />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">Industries</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Built for sites where video already exists
          </h2>
          <div className="mt-8">
            <IndustrySwitcher />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-site">
          <p className="eyebrow eyebrow-dark">Awards, press, and backing</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((award) => (
              <div key={award.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-lg font-semibold">{award.label}</p>
                <p className="mt-1 text-sm text-white/60">{award.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
