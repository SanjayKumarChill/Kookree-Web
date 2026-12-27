import type { Locale } from "@/lib/locale";
import { solutionsZh } from "@/lib/solutions-zh";

export const solutions = [
  {
    id: "security",
    name: "Security & Surveillance",
    pain: "Control rooms inherit hours of footage and a short list of preset alarms. The moment that matters is often described after the fact, then found by scrubbing.",
    queries: [
      "Two people fighting near entrance",
      "Person with backpack in restricted zone",
      "Unattended bag at the turnstile",
    ],
    outcomes: [
      "Natural-language search across recorded and live cameras",
      "Plain-language alerts to WhatsApp, email, VMS, or push",
      "Incident summaries that shorten post-event review",
    ],
  },
  {
    id: "government",
    name: "Government & Public Safety",
    pain: "Agencies need faster retrieval and tighter control over sensitive footage, without replacing the camera estate already in service.",
    queries: [
      "Person in corridor after hours",
      "Crowd forming at the public entrance",
      "Vehicle stopped in a no-stopping zone",
    ],
    outcomes: [
      "Search and alert workflows that non-specialists can operate",
      "On-premise or hybrid deployment for data residency",
      "Role-based access aligned with operational need",
    ],
  },
  {
    id: "defence",
    name: "Defence & Maritime",
    pain: "Maritime and defence sites generate video from cameras, vessels, and sensors that cannot always depend on cloud connectivity.",
    queries: [
      "Vessel loitering near restricted berth",
      "Personnel disembarking without uniform",
      "Activity on the quay after hours",
    ],
    outcomes: [
      "Edge and on-premise inference for disconnected or controlled sites",
      "Natural-language search across long archives",
      "Alerts configured in operational language",
    ],
  },
  {
    id: "aviation",
    name: "Aviation & MRO",
    pain: "Inspection and apron operations depend on visual checks that are slow to review and easy to miss under time pressure.",
    queries: [
      "Ground crew near aircraft engine",
      "Foreign object on the maintenance bay floor",
      "Person entering the apron without a vest",
    ],
    outcomes: [
      "Support for inspection and safety review workflows",
      "Searchable visual records from existing cameras",
      "Public IMDA OIP work on aircraft-engine inspection",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Elder Care",
    pain: "Care teams cannot watch every corridor. Falls, distress, and safeguarding concerns need earlier awareness with strict privacy controls.",
    queries: [
      "Fall detected in care ward",
      "Person on the floor in the corridor",
      "Resident leaving the ward unaccompanied",
    ],
    outcomes: [
      "Plain-language alerts for care and safety events",
      "SENSECARE early-warning work for child protection",
      "Privacy-preserving deployment options",
    ],
  },
  {
    id: "retail",
    name: "F&B & Retail Operations",
    pain: "Queue length, SOP adherence, and PPE checks are still often sampled by eye, after the peak has already passed.",
    queries: [
      "Queue longer than 5 people at counter",
      "Staff without hairnet at the prep station",
      "Drive-through lane blocked",
    ],
    outcomes: [
      "Queue and service-flow visibility",
      "SOP and PPE compliance alerts",
      "Less time spent reviewing routine footage",
    ],
  },
  {
    id: "facilities",
    name: "Smart Facilities",
    pain: "Facilities teams manage mixed camera estates and need one way to ask what happened, across buildings and shifts.",
    queries: [
      "Forklift entering pedestrian lane",
      "Door left open in the plant room",
      "Spill on the lobby floor",
    ],
    outcomes: [
      "Cross-camera search and people counting",
      "Workplace safety and equipment monitoring",
      "Integration with existing NVR, RTSP, and VMS",
    ],
  },
] as const;

export function getSolutions(locale: Locale) {
  return locale === "zh" ? solutionsZh : solutions;
}
