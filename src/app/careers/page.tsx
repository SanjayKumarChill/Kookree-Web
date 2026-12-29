import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getJobs, getSettings } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { sanitizeHtml } from "@/lib/sanitize";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/careers", t.careers.metaTitle, t.careers.metaDescription);
}

export default async function CareersPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const [jobs, settings] = await Promise.all([getJobs(locale), getSettings()]);

  return (
    <>
      <PageHero eyebrow={t.careers.eyebrow} title={t.careers.title} lede={t.careers.lede} />
      <section className="bg-paper py-16">
        <div className="container-site">
          {jobs.length > 0 ? (
            <div className="grid gap-4">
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
                    href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(`${t.careers.eyebrow}: ${job.title}`)}`}
                  >
                    {t.careers.apply}
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <a className="btn btn-dark" href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(t.careers.eyebrow)}`}>
              {settings.contactEmail}
            </a>
          )}
        </div>
      </section>
      <CtaBanner title={t.careers.ctaTitle} body={t.careers.ctaBody} showIllustration={false} />
    </>
  );
}
