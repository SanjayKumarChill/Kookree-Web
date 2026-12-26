import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { DemoForm } from "@/components/demo-form";
import { PageHero } from "@/components/page-hero";
import { getSettings } from "@/lib/content";
import { company } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Request a Sensemaker demo with Kookree in Singapore. Share your camera estate, deployment preference, and preferred call time.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a Sensemaker working session."
        lede="Tell us about the cameras, the deployment boundary, and the first question your team needs answered."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            {settings.bookingUrl ? (
              <div className="card-light rounded-[28px] p-6">
                <h2 className="font-display text-2xl font-semibold">Choose a time</h2>
                <p className="mt-2 text-sm leading-6 text-muted">Prefer to book directly? Open the scheduling page.</p>
                <a href={settings.bookingUrl} className="btn btn-primary mt-4" target="_blank" rel="noreferrer">
                  Open booking page
                </a>
              </div>
            ) : null}
            <DemoForm contactEmail={settings.contactEmail} />
            <ContactForm contactEmail={settings.contactEmail} />
          </div>
          <aside className="rounded-[28px] bg-ink p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">Singapore office</h2>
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
              LinkedIn
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
