import type { Metadata } from "next";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for use of the Kookree website and public materials.",
};

export default function TermsPage() {
  return (
    <article className="bg-paper pb-20 pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">Terms & Conditions</h1>
        <p className="mt-4 text-sm text-muted">Last updated: 20 December 2026</p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-charcoal/90">
          <p>
            These Terms govern use of the public website operated by {company.name}. By using the site, you agree to
            these Terms. If you do not agree, please do not use the site.
          </p>
          <h2 className="font-display text-2xl font-semibold">Website content</h2>
          <p>
            The site describes Sensemaker and Kookree’s public work. Interactive demos on this site are simulations for
            illustration. They are not a live connection to customer cameras and do not guarantee production accuracy,
            latency, or fitness for a particular site.
          </p>
          <h2 className="font-display text-2xl font-semibold">No professional reliance</h2>
          <p>
            Benchmark figures, including 10× faster incident detection, 90% operational automation, and −95% manual
            review time, are based on Kookree benchmarks and are not a warranty of results. Product supply, deployment,
            and support are governed by a separate written agreement.
          </p>
          <h2 className="font-display text-2xl font-semibold">Intellectual property</h2>
          <p>
            The Kookree name, bird mark, Sensemaker name, and site content are owned by Kookree or its licensors. You may
            not copy the site for commercial use without prior written permission.
          </p>
          <h2 className="font-display text-2xl font-semibold">Acceptable use</h2>
          <p>
            You may not misuse the site, attempt to disrupt it, or use it to transmit unlawful or harmful material.
          </p>
          <h2 className="font-display text-2xl font-semibold">Liability</h2>
          <p>
            To the extent permitted by Singapore law, Kookree is not liable for indirect or consequential loss arising
            from use of this public website. Nothing in these Terms excludes liability that cannot be excluded by law.
          </p>
          <h2 className="font-display text-2xl font-semibold">Governing law</h2>
          <p>
            These Terms are governed by the laws of Singapore. The courts of Singapore have exclusive jurisdiction,
            without limiting any mandatory consumer protections that may apply.
          </p>
          <h2 className="font-display text-2xl font-semibold">Contact</h2>
          <p>
            {company.name}
            <br />
            {company.address}
            <br />
            {company.email}
          </p>
        </div>
      </div>
    </article>
  );
}
