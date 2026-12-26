import type { Metadata } from "next";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Kookree Pte Ltd, covering website enquiries and personal data handled in Singapore.",
};

export default function PrivacyPage() {
  return (
    <article className="bg-paper pb-20 pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated: 20 December 2026</p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-charcoal/90">
          <p>
            This Privacy Policy explains how {company.name} (“Kookree”, “we”) handles personal data collected through
            kookree.ai and related enquiry channels. Kookree is incorporated in Singapore. We aim to handle personal data
            in line with the Personal Data Protection Act 2012 of Singapore.
          </p>
          <h2 className="font-display text-2xl font-semibold">Data we collect</h2>
          <p>
            When you contact us or request a demo, we may collect your name, work email, organisation, telephone number,
            industry, deployment preferences, and the content of your message. Enquiry records are stored so the team can
            respond. Our website may also collect standard technical logs such as IP address, browser type, and pages
            visited, where needed to operate and secure the site. If you accept analytics, we use Vercel Analytics to
            understand which pages are useful. You can decline analytics in the cookie banner.
          </p>
          <h2 className="font-display text-2xl font-semibold">How we use data</h2>
          <p>
            We use enquiry data to respond to you, arrange demonstrations, and evaluate whether Sensemaker is a fit for
            your environment. We do not sell personal data. We may share data with service providers who help us operate
            email, hosting, or scheduling, under obligations to protect that data.
          </p>
          <h2 className="font-display text-2xl font-semibold">Customer video data</h2>
          <p>
            Video and operational data processed in a Sensemaker deployment are governed by the customer agreement and
            the deployment architecture chosen for that site, which may be edge, on-premise, cloud, or hybrid. This
            website policy does not replace those deployment terms.
          </p>
          <h2 className="font-display text-2xl font-semibold">Retention and rights</h2>
          <p>
            We retain enquiry records only as long as needed for the purpose collected, or as required by law. You may
            request access to or correction of personal data we hold about you, or withdraw consent where processing
            depends on consent, by writing to {company.email}.
          </p>
          <h2 className="font-display text-2xl font-semibold">Contact</h2>
          <p>
            {company.name}
            <br />
            {company.address}
            <br />
            {company.email}
            <br />
            {company.phone}
          </p>
        </div>
      </div>
    </article>
  );
}
