import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/platform", t.platform.metaTitle, t.platform.metaDescription);
}

export default async function PlatformPage() {
  const t = getMessages(await getLocale());
  return (
    <>
      <PageHero eyebrow={t.platform.eyebrow} title={t.platform.title} lede={t.platform.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {t.platform.modules.map((module) => (
            <article key={module.id} id={module.id} className="card-light scroll-mt-28 rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{module.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{module.body}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
