import { getLocale } from "@/lib/locale-server";
import { privacyPolicy } from "@/lib/legal";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/privacy", t.privacy.metaTitle, t.privacy.metaDescription);
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = getMessages(locale);

  return (
    <article className="bg-paper pb-20 pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">{t.privacy.eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">{t.privacy.title}</h1>
        <p className="mt-4 text-sm text-muted">{t.privacy.updated}</p>
        {locale === "zh" && t.privacy.englishNote ? (
          <p className="mt-4 rounded-2xl bg-paper-2 px-4 py-3 text-sm leading-6 text-charcoal">{t.privacy.englishNote}</p>
        ) : null}
        <div className="mt-8 space-y-6 text-sm leading-7 text-charcoal/90">
          <p>{privacyPolicy.intro}</p>
          {privacyPolicy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-semibold">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3">
                  {paragraph}
                </p>
              ))}
              {section.groups?.map((group) => (
                <div key={group.title} className="mt-4">
                  <h3 className="font-semibold">{group.title}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {section.items ? (
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.closing ? <p className="mt-3">{section.closing}</p> : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
