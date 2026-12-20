import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Sensemaker Platform",
  description:
    "Explore Sensemaker modules: natural-language video search, plain-language alerts, summarisation, autonomous monitoring, VMS integration, and deployment modes.",
};

const modules = [
  {
    id: "search",
    title: "Natural-language video search",
    body: "Search hours of footage like a document archive. Type what you remember. Sensemaker returns timestamped clips with match confidence scores, without preset classes or manual tagging.",
  },
  {
    id: "alerts",
    title: "Plain-language real-time alerts",
    body: "Set a trigger in English, such as “person carrying backpack near restricted gate” or “queue longer than 5 people”. Notifications can go to WhatsApp, email, VMS, or push.",
  },
  {
    id: "summaries",
    title: "Automated summarisation and highlights",
    body: "Generate titles, timelines, highlights, and incident breakdowns so reviewers can start from the relevant moments rather than scrubbing a full recording.",
  },
  {
    id: "monitoring",
    title: "Autonomous monitoring",
    body: "Support cross-camera tracking, people counting, workplace safety and SOP or PPE checks, and equipment monitoring with context-aware detection.",
  },
  {
    id: "integration",
    title: "Existing NVR and VMS integration",
    body: "Connect to NVR, XVR, RTSP, ONVIF cameras, and video management systems. Sensemaker is designed to add intelligence without a rip-and-replace hardware programme.",
  },
  {
    id: "deploy",
    title: "Deploy anywhere",
    body: "Run on edge, on-premise, cloud, or hybrid infrastructure, with privacy-by-design safeguards for government, defence, and healthcare environments.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="Sensemaker, the operating layer for video that already exists."
        lede="One vision-language platform for search, alerts, summaries, and monitoring — written for operators, built for enterprise camera estates."
      />
      <section className="bg-paper py-16">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {modules.map((module) => (
            <article key={module.id} id={module.id} className="card-light scroll-mt-28 rounded-[24px] p-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">{module.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{module.body}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
