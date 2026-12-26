import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { LogoWall } from "@/components/logo-wall";
import { PageHero } from "@/components/page-hero";
import { getCaseStudies, getOrganisations } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Case Studies and Impact",
  description:
    "Public Kookree milestones: IMDA Open Innovation Platform wins, SENSECARE, aircraft-engine inspection, and organisations listed as trusting and using Kookree.",
  alternates: { canonical: "/customers" },
};

export default async function CustomersPage() {
  const [stories, organisations] = await Promise.all([getCaseStudies(), getOrganisations()]);

  return (
    <>
      <PageHero
        eyebrow="Customers and impact"
        title="Public milestones, stated plainly."
        lede="This page uses only publicly reported work. It does not invent customer quotations, unpublished metrics, or certifications."
      />
      <section className="bg-paper py-16">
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
        <div className="container-site mt-12">
          <h2 className="font-display text-2xl font-semibold">Trusted and used by</h2>
          <p className="mt-2 text-sm text-muted">
            Organisations publicly listed on kookree.ai.{" "}
            <Link href="/organisations" className="font-medium text-periwinkle">
              Open the organisation chapters
            </Link>
            .
          </p>
          <div className="mt-6">
            <LogoWall organisations={organisations} />
          </div>
          <div className="mt-8 rounded-[24px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">Request private references</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Enterprise and government buyers can request fuller references under NDA. Kookree will share what the
              relevant customer has authorised.
            </p>
            <Link href="/contact" className="btn btn-primary mt-5">
              Request references
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
