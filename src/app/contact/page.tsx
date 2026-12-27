import { ContactForm } from "@/components/contact-form";
import { DemoForm } from "@/components/demo-form";
import { PageHero } from "@/components/page-hero";
import { getSettingsForLocale } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { company } from "@/lib/site";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/contact", t.contact.metaTitle, t.contact.metaDescription);
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const settings = await getSettingsForLocale(locale);

  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} lede={t.contact.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            {settings.bookingUrl ? (
              <div className="card-light rounded-[28px] p-6">
                <h2 className="font-display text-2xl font-semibold">{t.contact.bookingTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{t.contact.bookingBody}</p>
                <a href={settings.bookingUrl} className="btn btn-primary mt-4" target="_blank" rel="noreferrer">
                  {t.contact.bookingCta}
                </a>
              </div>
            ) : null}
            <DemoForm contactEmail={settings.contactEmail} />
            <ContactForm contactEmail={settings.contactEmail} />
          </div>
          <aside className="rounded-[28px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">{t.contact.office}</h2>
            <p className="mt-4 text-sm leading-7 text-white/75">
              {company.name}
              <br />
              {settings.address}
            </p>
            <p className="mt-4 text-sm leading-7 text-white/75">
              <a className="hover:text-white" href={`mailto:${settings.contactEmail}`}>
                {settings.contactEmail}
              </a>
              <br />
              <a className="hover:text-white" href={settings.phoneHref}>
                {settings.phone}
              </a>
            </p>
            <a href={settings.linkedinUrl} className="mt-4 inline-flex text-sm font-semibold text-bird" target="_blank" rel="noreferrer">
              {t.contact.linkedin}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
