import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "Sensemaker solutions for security, government, defence and maritime, aviation MRO, healthcare and elder care, F&B and retail, and smart facilities.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Video understanding for the environments that already record everything."
        lede="Each vertical starts from a real operating constraint: too much footage, too few preset classes, and a need to act on a described event."
      />
      <section className="bg-paper py-16">
        <div className="container-site space-y-6">
          {solutions.map((solution) => (
            <article key={solution.id} id={solution.id} className="card-light scroll-mt-28 rounded-[28px] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{solution.name}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{solution.pain}</p>
              {solution.id === "healthcare" ? (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-charcoal">
                  SENSECARE is Kookree’s privacy-preserving early warning and response system for a child-protection
                  challenge from Singapore’s Ministry of Social and Family Development, recognised in Kookree’s fourth
                  IMDA Open Innovation Platform win.
                </p>
              ) : null}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-periwinkle">Sample queries</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {solution.queries.map((query) => (
                      <li key={query}>“{query}”</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-periwinkle">Operational outcomes</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {solution.outcomes.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
