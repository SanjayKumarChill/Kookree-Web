import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Security and Trust",
  description:
    "Sensemaker security posture: privacy-by-design, on-premise and edge processing, data residency, anonymisation, role-based access, and Singapore PDPA alignment.",
};

const items = [
  {
    title: "Privacy by design",
    body: "Processing is scoped to the operational purpose. Sensitive environments can keep analysis close to the source and limit what leaves the site.",
  },
  {
    title: "On-premise and air-gapped edge",
    body: "Defence, maritime, and controlled facilities can run inference on edge or on-premise infrastructure when cloud connectivity is unavailable or disallowed.",
  },
  {
    title: "Data residency",
    body: "Deployment mode is chosen with the buyer. Hybrid designs can keep raw video in the organisation’s environment while sharing only approved events or summaries.",
  },
  {
    title: "Anonymisation",
    body: "Where the use case allows, identifiable detail can be reduced before wider review. Kookree has publicly described privacy-by-design practices including data minimisation and anonymised training data.",
  },
  {
    title: "Role-based access",
    body: "Search, alert configuration, and footage review should be limited to named roles. Access design is part of the deployment, not an afterthought.",
  },
  {
    title: "Singapore PDPA alignment",
    body: "Programmes handling personal data in Singapore are expected to meet the Personal Data Protection Act, including purpose limitation, protection, and accountability. Sensemaker deployments are scoped with those obligations in view.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security and trust"
        title="Video intelligence that can live inside the boundary you already defend."
        lede="Government, defence, and healthcare buyers need more than a model demo. They need a clear account of where video is processed, who can see it, and what remains on site."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="container-site mt-8 text-sm leading-6 text-muted">
          This page describes design posture and deployment options. It is not a certification claim. Detailed
          architecture, retention, and access controls are confirmed during a scoped engagement.
        </p>
      </section>
      <CtaBanner />
    </>
  );
}
