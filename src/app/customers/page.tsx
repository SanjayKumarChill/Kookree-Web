import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { LogoWall } from "@/components/logo-wall";
import { PageHero } from "@/components/page-hero";
import { getCaseStudies, getOrganisations } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/customers", t.customers.metaTitle, t.customers.metaDescription);
}

export default async function CustomersPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const [stories, organisations] = await Promise.all([getCaseStudies(locale), getOrganisations(locale)]);

  return (
    <>
      <PageHero eyebrow={t.customers.eyebrow} title={t.customers.title} lede={t.customers.lede} />
      <section className="bg-paper py-16">
        {stories.length > 0 ? (
          <div className="container-site grid gap-4 md:grid-cols-2">
            {stories.map((item) => (
              <article key={item.id} className="card-light rounded-[24px] p-6">
                {item.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.coverUrl} alt="" className="mb-4 max-h-40 w-full rounded-2xl object-cover" />
                ) : null}
                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
              </article>
            ))}
          </div>
        ) : null}
        {organisations.length > 0 ? (
          <div className="container-site mt-12">
            <h2 className="font-display text-2xl font-semibold">{t.customers.trusted}</h2>
            <p className="mt-2 text-sm text-muted">
              {t.customers.trustedBody}{" "}
              <Link href="/organisations" className="font-medium text-periwinkle">
                {t.customers.chapters}
              </Link>
            </p>
            <div className="mt-6">
              <LogoWall organisations={organisations} />
            </div>
          </div>
        ) : null}
        <div className="container-site mt-12">
          <div className="rounded-[24px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">{t.customers.references}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">{t.customers.referencesBody}</p>
            <Link href="/contact" className="btn btn-primary mt-5">
              {t.customers.referencesCta}
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
