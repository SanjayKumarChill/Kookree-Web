import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/security", t.security.metaTitle, t.security.metaDescription);
}

export default async function SecurityPage() {
  const t = getMessages(await getLocale());
  return (
    <>
      <PageHero eyebrow={t.security.eyebrow} title={t.security.title} lede={t.security.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {t.security.items.map((item) => (
            <article key={item.title} className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="container-site mt-8 text-sm leading-6 text-muted">{t.security.note}</p>
      </section>
      <CtaBanner />
    </>
  );
}
