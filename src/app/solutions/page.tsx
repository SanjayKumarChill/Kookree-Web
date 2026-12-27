import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getSolutions } from "@/lib/solutions";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/solutions", t.solutions.metaTitle, t.solutions.metaDescription);
}

export default async function SolutionsPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const solutions = getSolutions(locale);
  return (
    <>
      <PageHero eyebrow={t.solutions.eyebrow} title={t.solutions.title} lede={t.solutions.lede} />
      <section className="bg-paper py-16">
        <div className="container-site space-y-6">
          {solutions.map((solution) => (
            <article key={solution.id} id={solution.id} className="card-light scroll-mt-28 rounded-[28px] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{solution.name}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{solution.pain}</p>
              {solution.id === "healthcare" ? (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-charcoal">{t.solutions.sensecare}</p>
              ) : null}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-periwinkle">{t.solutions.queries}</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {solution.queries.map((query) => (
                      <li key={query}>“{query}”</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-periwinkle">{t.solutions.outcomes}</h3>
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
