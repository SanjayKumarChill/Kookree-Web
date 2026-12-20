import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { company, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Kookree Pte Ltd is a Singapore AI company founded in 2022. Meet the leadership team, backing, press, and careers contact.",
};

const careers = [
  {
    title: "Applied AI and computer vision",
    body: "Model, evaluation, and deployment work behind Sensemaker.",
  },
  {
    title: "Platform and integration engineering",
    body: "Camera ingest, on-premise delivery, and operator interfaces.",
  },
  {
    title: "Enterprise and public-sector engagement",
    body: "Scoping pilots with security, government, and industry teams.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="A Singapore AI company building video systems people can question in plain language."
        lede="Kookree Pte Ltd was founded in 2022. The company builds Sensemaker for intelligent video understanding, with public work across enterprise, government, and social-impact challenges."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <article>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Mission</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Kookree is dedicated to advancing artificial intelligence to serve the broader good. The company’s stated
              mission is to use AI for complex challenges and to make those capabilities accessible, with attention to
              safety, inclusivity, and equitable outcomes.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Sensemaker is the commercial expression of that work in video: search, alerts, and monitoring that
              operators can run without writing code, including in environments that require on-premise control.
            </p>
          </article>
          <article className="card-light rounded-[24px] p-6">
            <h2 className="font-display text-2xl font-semibold">Backing and recognition</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              <li>4× IMDA Open Innovation Platform winner</li>
              <li>Selected for Google Cloud’s AI First Singapore accelerator, 1 of 25 companies</li>
              <li>Backed by Enterprise Singapore and NTUitive</li>
              <li>Featured in Lianhe Zaobao and Asian Defence Journal</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="team" className="scroll-mt-28 bg-paper-2 py-16">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Leadership</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {team.map((person) => (
              <article key={person.name} className="card-light rounded-[24px] p-6">
                <h3 className="font-display text-xl font-semibold">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-periwinkle">{person.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{person.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Press</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <a
              href="https://www.zaobao.com.sg/finance/singapore/story20241114-5329031"
              className="card-light rounded-[24px] p-6"
              target="_blank"
              rel="noreferrer"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Lianhe Zaobao</p>
              <h3 className="mt-2 font-display text-xl font-semibold">Kookree and generative video, November 2024</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Profile covering the company’s founding in 2022, video analytics adoption, and selection for Google
                Cloud’s AI First Singapore programme.
              </p>
            </a>
            <a
              href="https://adj.com.my/2025/05/06/kelvin-kok-ceo-kookree-ai/"
              className="card-light rounded-[24px] p-6"
              target="_blank"
              rel="noreferrer"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">Asian Defence Journal</p>
              <h3 className="mt-2 font-display text-xl font-semibold">Kelvin Kok at IMDEX Asia 2025</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Interview on ethics, privacy, maritime domain awareness, and natural-language video search.
              </p>
            </a>
          </div>
        </div>
      </section>

      <section id="careers" className="scroll-mt-28 bg-ink py-16 text-white">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Careers</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
            Kookree is a small Singapore team. If you want to work on video understanding, write to us with your
            background. There is no separate applicant portal.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {careers.map((role) => (
              <article key={role.title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg font-semibold">{role.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{role.body}</p>
                <a
                  className="mt-4 inline-flex text-sm font-semibold text-bird"
                  href={`mailto:${company.email}?subject=${encodeURIComponent(`Careers: ${role.title}`)}`}
                >
                  Email your interest
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
