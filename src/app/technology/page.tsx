import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "How Sensemaker’s vision-language architecture connects cameras to edge, on-premise, or cloud inference, then to search, alerts, and integrations.",
};

const specs = [
  ["Camera ingest", "RTSP and ONVIF camera streams"],
  ["Recorders", "Existing NVR and XVR environments"],
  ["Management", "VMS integration for operational workflows"],
  ["Events", "Webhooks and API delivery for alerts and results"],
  ["Deployment", "Edge, on-premise, cloud, and hybrid"],
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="A vision-language model between the camera and the decision."
        lede="Sensemaker interprets frames with language, so a new operational question does not have to wait for a new detector class."
      />
      <section className="bg-paper py-16">
        <div className="container-site">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">System path</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {["Cameras and recorders", "Edge, on-prem, or cloud inference", "Search and alert services", "Operator channels and VMS"].map(
              (step, index) => (
                <div key={step} className="rounded-[24px] bg-ink p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.14em] text-bird">0{index + 1}</p>
                  <p className="mt-3 font-display text-lg font-semibold">{step}</p>
                </div>
              ),
            )}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold">Why language removes the preset bottleneck</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Closed-class analytics require someone to anticipate the event and encode it. A VLM can match a described
                scene — people, objects, actions, and context — so teams can ask new questions of footage they already
                hold. Presets remain useful for narrow checks. Language covers the incidents that were never configured.
              </p>
            </article>
            <article className="card-light rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold">Integration specifications</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-black/8 pb-3">
                    <dt className="font-medium">{label}</dt>
                    <dd className="text-right text-muted">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
