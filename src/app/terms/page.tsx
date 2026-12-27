import { getSettingsForLocale } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { company } from "@/lib/site";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/terms", t.terms.metaTitle, t.terms.metaDescription);
}

export default async function TermsPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const settings = await getSettingsForLocale(locale);

  return (
    <article className="bg-paper pb-20 pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">{t.terms.eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">{t.terms.title}</h1>
        <p className="mt-4 text-sm text-muted">{t.terms.updated}</p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-charcoal/90">
          <p>{t.terms.intro}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.contentTitle}</h2>
          <p>{t.terms.content}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.relianceTitle}</h2>
          <p>{t.terms.reliance}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.ipTitle}</h2>
          <p>{t.terms.ip}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.useTitle}</h2>
          <p>{t.terms.use}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.liabilityTitle}</h2>
          <p>{t.terms.liability}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.lawTitle}</h2>
          <p>{t.terms.law}</p>
          <h2 className="font-display text-2xl font-semibold">{t.terms.contactTitle}</h2>
          <p>
            {company.name}
            <br />
            {settings.address}
            <br />
            {settings.contactEmail}
          </p>
        </div>
      </div>
    </article>
  );
}
