import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { getTeam } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/company", t.company.metaTitle, t.company.metaDescription);
}

export default async function CompanyPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const team = await getTeam(locale);

  return (
    <>
      <PageHero eyebrow={t.company.eyebrow} title={t.company.title} lede={t.company.lede} />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <article>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.company.mission}</h2>
            <p className="mt-4 text-sm leading-7 text-muted">{t.company.mission1}</p>
            <p className="mt-4 text-sm leading-7 text-muted">{t.company.mission2}</p>
          </article>
          <article className="card-light rounded-[24px] p-6">
            <h2 className="font-display text-2xl font-semibold">{t.company.backing}</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              {t.company.backingItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {team.length > 0 ? (
        <section id="team" className="scroll-mt-28 bg-paper-2 py-16">
          <div className="container-site">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.company.leadership}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {team.map((person) => (
                <article key={person.id} className="card-light rounded-[24px] p-6">
                  {person.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={person.photoUrl} alt={`${person.name}, ${person.role}`} className="mb-4 h-20 w-20 rounded-full object-cover" />
                  ) : null}
                  <h3 className="font-display text-xl font-semibold">{person.name}</h3>
                  <p className="mt-1 text-sm font-medium text-periwinkle">{person.role}</p>
                  {person.bio ? <p className="mt-3 text-sm leading-6 text-muted">{person.bio}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper py-16">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.company.press}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <a
              href="https://www.zaobao.com.sg/finance/singapore/story20241114-5329031"
              className="card-light rounded-[24px] p-6"
              target="_blank"
              rel="noreferrer"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{t.company.zaobaoKicker}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{t.company.zaobaoTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{t.company.zaobaoBody}</p>
            </a>
            <a
              href="https://adj.com.my/2025/05/06/kelvin-kok-ceo-kookree-ai/"
              className="card-light rounded-[24px] p-6"
              target="_blank"
              rel="noreferrer"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">{t.company.adjKicker}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{t.company.adjTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{t.company.adjBody}</p>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.company.careers}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">{t.company.careersBody}</p>
          <Link href="/careers" className="btn btn-primary mt-6">
            {t.company.careersCta}
          </Link>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
