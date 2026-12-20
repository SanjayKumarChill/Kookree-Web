export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readTime: string;
  category: string;
  body: { heading: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "vision-language-models-for-video-intelligence",
    title: "Vision-language models for video intelligence",
    dek: "How a VLM lets operators search and brief cameras in plain language, without waiting for a new detector class.",
    date: "12 November 2026",
    readTime: "7 min read",
    category: "Technology",
    body: [
      {
        heading: "From labels to descriptions",
        paragraphs: [
          "Traditional video analytics is built around a closed list of classes: person, vehicle, hard hat, intrusion line. That works when the operational question is stable and already encoded. It breaks down when a supervisor needs to find a specific moment that nobody labelled in advance.",
          "A vision-language model, or VLM, is trained to connect what appears in an image or video frame with the language people actually use. Instead of asking whether a preset fired, an operator can ask for “person carrying a backpack near the restricted gate” and receive timestamped clips ranked by match confidence.",
        ],
      },
      {
        heading: "What changes in daily operations",
        paragraphs: [
          "Search becomes closer to a document search. Investigators type what they remember. Supervisors set an alert in a sentence. Reviewers receive a short incident summary rather than a timeline they must scrub by hand.",
          "The practical benefit is not that every frame is magically understood. It is that the system can respond to new questions without a model-retraining cycle for every new phrase. Presets remain useful for narrow, high-frequency checks. Language covers the long tail of real incidents.",
        ],
      },
      {
        heading: "Where Sensemaker fits",
        paragraphs: [
          "Sensemaker is Kookree’s VLM platform for intelligent video understanding. It is designed to sit on existing cameras and video systems, then support search, plain-language alerts, summarisation, and monitoring across edge, on-premise, cloud, or hybrid deployments.",
          "For teams that cannot afford to miss a frame, the useful test is simple: can a non-specialist describe the event, find it, and act on it without waiting for an engineer to add a new class?",
        ],
      },
    ],
  },
  {
    slug: "on-prem-vs-cloud-video-ai",
    title: "On-premise versus cloud video AI for government and defence",
    dek: "Deployment choice is a trust decision. Data residency, connectivity, and operational control matter as much as model quality.",
    date: "28 October 2026",
    readTime: "8 min read",
    category: "Security",
    body: [
      {
        heading: "The constraint is often the network, not the model",
        paragraphs: [
          "Government, defence, and healthcare buyers rarely evaluate video AI on accuracy alone. They ask where frames are processed, who can reach the archive, and whether the system still works if a site is disconnected.",
          "Cloud deployment can simplify fleet management and cross-site search. It is a poor fit when policy requires video to remain inside a facility, or when a vessel, hangar, or remote post cannot depend on a continuous uplink.",
        ],
      },
      {
        heading: "Edge and on-premise keep inference close to the camera",
        paragraphs: [
          "Edge processing runs inference near the camera or recorder. On-premise deployment keeps the wider archive and search index inside the organisation’s environment. Hybrid designs send only the events, metadata, or approved summaries that policy allows.",
          "Kookree designed Sensemaker for edge, on-premise, cloud, and hybrid use, with privacy-by-design safeguards for sensitive environments. The right pattern depends on the site, not on a single preferred architecture.",
        ],
      },
      {
        heading: "Questions worth asking before a pilot",
        paragraphs: [
          "Where do raw frames live after inference? Can the system operate air-gapped? Which roles can search footage? How are alerts delivered if the wider network is unavailable? What is retained, and for how long?",
          "A credible video AI programme answers those questions before the first camera is connected. Model demos are useful. Deployment boundaries are what make the system acceptable to a security or compliance owner.",
        ],
      },
    ],
  },
  {
    slug: "beyond-preset-cctv-analytics",
    title: "Moving beyond preset CCTV analytics",
    dek: "Preset detectors still have a place. They are no longer enough when the incident you need was never on the configuration list.",
    date: "9 October 2026",
    readTime: "6 min read",
    category: "Operations",
    body: [
      {
        heading: "The hidden cost of a closed class list",
        paragraphs: [
          "Preset analytics ask an integrator to decide, in advance, which events matter. Line crossing, loitering, missing helmet, abandoned object. Each rule is brittle. A new uniform, a changed camera angle, or an incident that was never anticipated produces either silence or noise.",
          "Meanwhile, most footage is still reviewed by people. After an incident, someone scrubs hours of video looking for a moment that a colleague can describe in one sentence.",
        ],
      },
      {
        heading: "Language as the operating interface",
        paragraphs: [
          "Natural-language search and alerts change the interface. The operator describes the event. The system returns clips with timestamps and confidence scores, or notifies a channel when a matching scene appears.",
          "This does not remove the need for human judgement. It removes the delay between a described need and a usable result. That delay is where investigations stall and where control rooms miss the first minutes of an event.",
        ],
      },
      {
        heading: "A practical migration path",
        paragraphs: [
          "Most sites should keep the cameras, recorders, and VMS they already own. Sensemaker is built to connect to existing NVR, XVR, RTSP, ONVIF, and VMS environments, so a team can add language search and alerts without a rip-and-replace programme.",
          "Start with one painful workflow: post-incident search, a recurring safety check, or a queue that staff currently watch by eye. Prove the retrieval quality. Then widen the set of questions the cameras can answer.",
        ],
      },
    ],
  },
  {
    slug: "privacy-by-design-video-ai",
    title: "Privacy-by-design video AI for healthcare and public agencies",
    dek: "Safeguarding and care settings need earlier awareness without turning every corridor into an unmanaged archive.",
    date: "3 December 2026",
    readTime: "7 min read",
    category: "Trust",
    body: [
      {
        heading: "Earlier warning still has to respect dignity",
        paragraphs: [
          "Healthcare, elder care, and child-protection environments need timely awareness. They also carry a duty to limit who sees identifiable footage and why. A system that improves detection by widening access to raw video has solved one problem by creating another.",
          "Privacy-by-design starts with purpose. Collect and process what the use case requires. Keep inference close to the source when policy demands it. Give named roles access to search and alerts, and keep an audit trail of that access.",
        ],
      },
      {
        heading: "SENSECARE and sensitive public use",
        paragraphs: [
          "Kookree’s fourth IMDA Open Innovation Platform win addressed a child-protection challenge from Singapore’s Ministry of Social and Family Development. The resulting system, SENSECARE, is an AI-powered, privacy-preserving early warning and response approach designed to identify potential safeguarding concerns without relying on conventional video surveillance.",
          "That work sits alongside Sensemaker deployments where video already exists and must be searched or monitored more effectively. The common requirement is control: agencies need to decide what is analysed, where it is processed, and who is notified.",
        ],
      },
      {
        heading: "Alignment with Singapore operating expectations",
        paragraphs: [
          "Singapore organisations handling personal data are expected to meet the Personal Data Protection Act, including purpose limitation, protection, and accountability. Video AI programmes should be designed so those obligations are operational, not only contractual.",
          "For buyers, the useful artefacts are a deployment diagram, a data-flow description, role definitions, retention rules, and a clear statement of what leaves the site. Trust is built from those specifics.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
