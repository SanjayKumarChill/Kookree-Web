import { getSettingsForLocale } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { company } from "@/lib/site";
import { formatMessage, getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/privacy", t.privacy.metaTitle, t.privacy.metaDescription);
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const settings = await getSettingsForLocale(locale);

  return (
    <article className="bg-paper pb-20 pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">{t.privacy.eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">{t.privacy.title}</h1>
        <p className="mt-4 text-sm text-muted">{t.privacy.updated}</p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-charcoal/90">
          <p>{t.privacy.intro}</p>
          <h2 className="font-display text-2xl font-semibold">{t.privacy.collectTitle}</h2>
          <p>{t.privacy.collect}</p>
          <h2 className="font-display text-2xl font-semibold">{t.privacy.useTitle}</h2>
          <p>{t.privacy.use}</p>
          <h2 className="font-display text-2xl font-semibold">{t.privacy.videoTitle}</h2>
          <p>{t.privacy.video}</p>
          <h2 className="font-display text-2xl font-semibold">{t.privacy.retainTitle}</h2>
          <p>{formatMessage(t.privacy.retain, { email: settings.contactEmail })}</p>
          <h2 className="font-display text-2xl font-semibold">{t.privacy.contactTitle}</h2>
          <p>
            {company.name}
            <br />
            {settings.address}
            <br />
            {settings.contactEmail}
            <br />
            {settings.phone}
          </p>
        </div>
      </div>
    </article>
  );
}
