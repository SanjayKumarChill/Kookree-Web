import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getJobs, getSettings } from "@/lib/content";
import { sanitizeHtml } from "@/lib/sanitize";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles at Kookree Pte Ltd in Singapore.",
  alternates: { canonical: "/careers" },
};

export default async function CareersPage() {
  const [jobs, settings] = await Promise.all([getJobs(), getSettings()]);

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work on video systems people can question in plain language."
        lede="Kookree is a small Singapore team. Open roles are listed below. If none match exactly, you can still write with your background."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4">
          {jobs.map((job) => (
            <article key={job.id} className="card-light rounded-[24px] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">
                {job.department} · {job.location} · {job.employmentType}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold">{job.title}</h2>
              <div
                className="prose-kookree mt-3 text-sm leading-6 text-muted"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(job.descriptionHtml) }}
              />
              <a
                className="btn btn-dark mt-5"
                href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(`Careers: ${job.title}`)}`}
              >
                Apply by email
              </a>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner title="Want to talk about a role?" body="Write to the Kookree team with your background and the work you want to do." />
    </>
  );
}
