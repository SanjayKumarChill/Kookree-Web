import { AlertBuilder } from "@/components/alert-builder";
import { Comparison } from "@/components/comparison";
import { CtaBanner } from "@/components/cta-banner";
import { HeroPreview } from "@/components/hero-preview";
import { HomeHeroCopy } from "@/components/home-hero-copy";
import { HowItWorks } from "@/components/how-it-works";
import { IndustrySwitcher } from "@/components/industry-switcher";
import { LogoWall } from "@/components/logo-wall";
import { RoiCalculator } from "@/components/roi-calculator";
import { SearchPlayground } from "@/components/search-playground";
import { getOrganisations, getSettingsForLocale } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const locale = await getLocale();
  const t = getMessages(locale);
  return localizedMetadata("/", t.meta.homeTitle, t.meta.homeDescription);
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const [organisations, settings] = await Promise.all([getOrganisations(locale), getSettingsForLocale(locale)]);

  return (
    <>
      <section className="ambient relative overflow-hidden pb-16 pt-28 text-white">
        <div className="grid-fade absolute inset-0" />
        <div className="container-site relative">
          <HomeHeroCopy />
          <div className="mt-10">
            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-site">
          <p className="eyebrow">{t.home.trustedEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em]">{t.home.trustedTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{t.home.trustedBody}</p>
          <div className="mt-8">
            <LogoWall organisations={organisations} />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {settings.metrics.map((metric) => (
            <div key={metric.label} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
              <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-bird">{metric.value}</p>
              <h2 className="mt-3 font-display text-xl font-semibold">{metric.label}</h2>
              <p className="mt-2 text-sm leading-6 text-white/65">{metric.note}</p>
            </div>
          ))}
        </div>
        <p className="container-site mt-4 text-xs text-white/45">{t.home.metricsNote}</p>
      </section>

      <section id="demo" className="scroll-mt-28 bg-ink pb-20 text-white">
        <div className="container-site">
          <SearchPlayground />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">{t.home.howEyebrow}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{t.home.howTitle}</h2>
          <div className="mt-8">
            <HowItWorks />
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20">
        <div className="container-site">
          <p className="eyebrow">{t.home.alertsEyebrow}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{t.home.alertsTitle}</h2>
          <div className="mt-8">
            <AlertBuilder />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">{t.home.compareEyebrow}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{t.home.compareTitle}</h2>
          <p className="mt-3 text-sm text-muted md:hidden">{t.home.compareSwipe}</p>
          <div className="mt-8 max-w-full overflow-x-auto pb-2">
            <Comparison />
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20">
        <div className="container-site">
          <p className="eyebrow">{t.home.roiEyebrow}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{t.home.roiTitle}</h2>
          <div className="mt-8">
            <RoiCalculator />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site">
          <p className="eyebrow">{t.home.industryEyebrow}</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{t.home.industryTitle}</h2>
          <div className="mt-8">
            <IndustrySwitcher />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-site">
          <p className="eyebrow eyebrow-dark">{t.home.awardsEyebrow}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.awards.map((award) => (
              <div key={award.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-lg font-semibold">{award.label}</p>
                <p className="mt-1 text-sm text-white/60">{award.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
