import type { Metadata } from "next";
import { DemoForm } from "@/components/demo-form";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "Request a Sensemaker demo with Kookree in Singapore. Share your camera estate, deployment preference, and preferred call time.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a Sensemaker working session."
        lede="Tell us about the cameras, the deployment boundary, and the first question your team needs answered."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <DemoForm />
          <aside className="rounded-[28px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">Singapore office</h2>
            <p className="mt-4 text-sm leading-7 text-white/75">
              {company.name}
              <br />
              {company.addressLine}
              <br />
              {company.cityLine}
            </p>
            <p className="mt-4 text-sm leading-7 text-white/75">
              <a className="hover:text-white" href={`mailto:${company.email}`}>
                {company.email}
              </a>
              <br />
              <a className="hover:text-white" href={company.phoneHref}>
                {company.phone}
              </a>
            </p>
            <a
              href={company.linkedin}
              className="mt-4 inline-flex text-sm font-semibold text-bird"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
