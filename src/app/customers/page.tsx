import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { trustedBy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies and Impact",
  description:
    "Public Kookree milestones: IMDA Open Innovation Platform wins, SENSECARE, aircraft-engine inspection, and organisations listed as trusting and using Kookree.",
};

const milestones = [
  {
    title: "Four IMDA Open Innovation Platform wins",
    body: "Kookree has won the IMDA Open Innovation Platform four times. Public accounts include awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.",
  },
  {
    title: "Aircraft-engine inspection",
    body: "The third IMDA PIXEL / OIP win addressed aircraft-engine borescope inspection for aerospace MRO. The work supports human-in-the-loop review of defects such as cracks, corrosion, foreign object debris, and thermal damage. A*STAR ARTC published Kookree as the winner of the related 2024 startup challenge problem statement for SAESL.",
  },
  {
    title: "SENSECARE for MSF",
    body: "Kookree’s fourth IMDA OIP win addressed a child-protection challenge from the Ministry of Social and Family Development. SENSECARE is described as an AI-powered, privacy-preserving early warning and response system designed to identify potential safeguarding concerns without relying on conventional video surveillance.",
  },
  {
    title: "Enterprise adoption",
    body: "Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub. NTU’s 2024 Innovation Port note recorded proof-of-concept trials with an airport and users in the defence sector.",
  },
  {
    title: "Maritime and defence dialogue",
    body: "Asian Defence Journal interviewed CEO Kelvin Kok at IMDEX Asia 2025 on privacy, maritime domain awareness, natural-language video search, and edge or on-premise deployment.",
  },
  {
    title: "Operational pilots",
    body: "Kookree’s public materials describe deployments and trials across security, media, storage, logistics, airport, and defence users. Detailed customer outcomes beyond these public statements are available under NDA.",
  },
];

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers and impact"
        title="Public milestones, stated plainly."
        lede="This page uses only publicly reported work. It does not invent customer quotations, unpublished metrics, or certifications."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {milestones.map((item) => (
            <article key={item.title} className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="container-site mt-12">
          <h2 className="font-display text-2xl font-semibold">Trusted and used by</h2>
          <p className="mt-2 text-sm text-muted">
            As listed on kookree.ai.{" "}
            <Link href="/organisations" className="font-medium text-periwinkle">
              Open the organisation chapters
            </Link>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {trustedBy.map((name) => (
              <span key={name} className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm">
                {name}
              </span>
            ))}
          </div>
          <div className="mt-8 rounded-[24px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">Request private references</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Enterprise and government buyers can request fuller references under NDA. Kookree will share what the
              relevant customer has authorised.
            </p>
            <Link href="/contact" className="btn btn-primary mt-5">
              Request references
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
