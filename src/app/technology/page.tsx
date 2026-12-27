import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/technology", t.technology.metaTitle, t.technology.metaDescription);
}

export default async function TechnologyPage() {
  const t = getMessages(await getLocale());
  return (
    <>
      <PageHero eyebrow={t.technology.eyebrow} title={t.technology.title} lede={t.technology.lede} />
      <section className="bg-paper py-16">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.technology.path}</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {t.technology.steps.map((step, index) => (
              <div key={step} className="rounded-[24px] bg-ink p-5 text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-bird">0{index + 1}</p>
                <p className="mt-3 font-display text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold">{t.technology.whyTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{t.technology.whyBody}</p>
            </article>
            <article className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold">{t.technology.specsTitle}</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {t.technology.specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-black/8 pb-3">
                    <dt className="font-medium">{label}</dt>
                    <dd className="text-right text-muted">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
