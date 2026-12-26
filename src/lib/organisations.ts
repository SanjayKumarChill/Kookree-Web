export type Organisation = {
  slug: string;
  name: string;
  shortName: string;
  sector: string;
  logo: string;
  logoAlt: string;
  crest?: string;
  crestAlt?: string;
  logoTone: "dark" | "light";
  capabilities: string[];
  paragraph: string;
  websiteUrl?: string;
};

export const organisations: Organisation[] = [
  {
    slug: "st-engineering",
    name: "ST Engineering",
    shortName: "ST Engineering",
    sector: "Technology and engineering",
    logo: "/logos/st-engineering.png",
    logoAlt: "ST Engineering logo",
    logoTone: "light",
    capabilities: ["Natural-Language Search", "Real-Time Alerts", "On-Premise Deployment", "Existing VMS Integration"],
    paragraph:
      "ST Engineering is a Singapore technology, defence and engineering group whose work spans aerospace, smart city, defence and public security systems. Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering. In environments like these, Sensemaker is built to sit on existing cameras and recorders, let operators search footage in plain language, and raise alerts without replacing the systems already in service.",
  },
  {
    slug: "starhub",
    name: "StarHub",
    shortName: "StarHub",
    sector: "Telecommunications",
    logo: "/logos/starhub.png",
    logoAlt: "StarHub logo",
    logoTone: "dark",
    capabilities: ["Natural-Language Search", "Real-Time Alerts", "Cloud or Hybrid Deployment", "Operational Monitoring"],
    paragraph:
      "StarHub is a Singapore telecommunications company serving consumer and enterprise connectivity, including networks that carry operational video and site data. The same November 2024 Lianhe Zaobao report said Kookree’s video analysis solution had been adopted by StarHub. For a connectivity and enterprise-services environment, Sensemaker’s role is to make recorded and live video searchable and actionable, with deployment choices that can follow the customer’s own infrastructure boundary.",
  },
  {
    slug: "changi-airport",
    name: "Changi Airport",
    shortName: "Changi Airport",
    sector: "Aviation",
    logo: "/logos/changi-airport.png",
    logoAlt: "Changi Airport logo",
    logoTone: "dark",
    capabilities: ["Natural-Language Search", "Real-Time Alerts", "People and Queue Monitoring", "Privacy-by-Design"],
    paragraph:
      "Changi Airport is Singapore’s principal international airport, a large operational estate of terminals, aprons, service areas and security checkpoints. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Airport operations generate continuous video across many cameras; Sensemaker is designed for that setting, where staff need to find a described moment, watch queues and restricted areas, and review incidents without scrubbing hours of footage by hand.",
  },
  {
    slug: "dsta",
    name: "DSTA",
    shortName: "DSTA",
    sector: "Defence technology",
    logo: "/logos/dsta.png",
    logoAlt: "DSTA logo",
    logoTone: "dark",
    capabilities: ["On-Premise Deployment", "Edge Processing", "Natural-Language Search", "Privacy-by-Design"],
    paragraph:
      "The Defence Science and Technology Agency develops and delivers technology for Singapore’s defence and security needs. DSTA is publicly listed on kookree.ai among the organisations that trust and use Kookree. Defence programmes typically require tight control over where video is processed and who can search it. Sensemaker supports edge and on-premise deployment so analysis can stay inside a controlled environment rather than depending on a public cloud path.",
  },
  {
    slug: "rsn",
    name: "Republic of Singapore Navy",
    shortName: "RSN",
    sector: "Defence and maritime",
    logo: "/logos/rsn.png",
    logoAlt: "Republic of Singapore Navy logo",
    crest: "/logos/rsn-crest.png",
    crestAlt: "Republic of Singapore Navy crest",
    logoTone: "dark",
    capabilities: ["Natural-Language Search", "Edge and On-Premise Deployment", "Real-Time Alerts", "Maritime Monitoring"],
    paragraph:
      "The Republic of Singapore Navy safeguards Singapore’s waters and maritime approaches. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. The source logo set includes both the Navy crest, with the motto Yang Pertama dan Utama, and the Navy wordmark. Maritime sites produce long video archives from shore, vessel and facility cameras, often with limited connectivity. Sensemaker is built to search that footage in operational language and to run where a ship or base cannot rely on a continuous uplink.",
  },
  {
    slug: "a-star",
    name: "A*STAR",
    shortName: "A*STAR",
    sector: "Research and innovation",
    logo: "/logos/a-star.png",
    logoAlt: "A*STAR logo",
    logoTone: "dark",
    capabilities: ["Visual Inspection Support", "Natural-Language Search", "On-Premise Deployment", "Human-in-the-Loop Review"],
    paragraph:
      "A*STAR, the Agency for Science, Technology and Research, is Singapore’s lead public-sector research organisation. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Kookree’s publicly reported aircraft-engine inspection win, run through the IMDA Open Innovation Platform with A*STAR’s Advanced Remanufacturing and Technology Centre, sits in the same applied-research setting: visual review of complex industrial scenes, with a person remaining in the loop. Sensemaker’s broader video-understanding tools are aimed at making those visual records searchable and easier to brief.",
  },
  {
    slug: "aetos",
    name: "AETOS",
    shortName: "AETOS",
    sector: "Security services",
    logo: "/logos/aetos.png",
    logoAlt: "AETOS logo",
    logoTone: "dark",
    capabilities: ["Real-Time Alerts", "Natural-Language Search", "Existing Camera Integration", "Incident Summaries"],
    paragraph:
      "AETOS is a Singapore security services provider supporting guarding, auxiliary police and related protective operations. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Security teams inherit large camera estates and a short list of preset alarms. Sensemaker is designed for that control-room problem: describe the event, retrieve timestamped clips with confidence scores, and send plain-language alerts to the channels operators already use.",
  },
  {
    slug: "nparks",
    name: "National Parks",
    shortName: "NParks",
    sector: "Parks and public spaces",
    logo: "/logos/nparks.png",
    logoAlt: "National Parks logo",
    logoTone: "dark",
    capabilities: ["Natural-Language Search", "Real-Time Alerts", "Smart Facilities Monitoring", "Privacy-by-Design"],
    paragraph:
      "National Parks Board manages Singapore’s parks, gardens, nature reserves and the greenery that runs through the city. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Parks and visitor sites combine public access, after-hours risk and widely spread cameras. Sensemaker can help operators search for a described scene, set alerts in plain language, and review incidents across facilities without treating every camera as a separate manual task.",
  },
  {
    slug: "ncss",
    name: "NCSS",
    shortName: "NCSS",
    sector: "Social service",
    logo: "/logos/ncss.png",
    logoAlt: "NCSS logo",
    logoTone: "dark",
    capabilities: ["Privacy-by-Design", "Real-Time Alerts", "Care-Setting Monitoring", "Role-Based Access"],
    paragraph:
      "The National Council of Social Service is Singapore’s coordinating body for the social service sector. NCSS is publicly listed on kookree.ai among the organisations that trust and use Kookree. Social-service environments need earlier awareness of safety and care events, with strict limits on who can see identifiable footage. Sensemaker’s privacy-by-design deployment options, including on-premise processing and role-based access, are meant for settings where dignity and operational control matter as much as detection.",
  },
  {
    slug: "scs",
    name: "SCS",
    shortName: "SCS",
    sector: "Listed organisation",
    logo: "/logos/scs.png",
    logoAlt: "SCS logo",
    logoTone: "dark",
    capabilities: ["Natural-Language Search", "Real-Time Alerts", "Existing VMS Integration", "Hybrid Deployment"],
    paragraph:
      "SCS is publicly listed on kookree.ai among the organisations that trust and use Kookree. The mark used here is the SCS logo from that public listing. Kookree does not publish a separate project narrative for SCS on this site. The relevant fit is the same one Sensemaker is built for across enterprise and institutional camera estates: search footage with ordinary language, set alerts without a new preset class, and keep the video systems already in place.",
  },
  {
    slug: "bizlink",
    name: "BizLink",
    shortName: "BizLink",
    sector: "Disability employment",
    logo: "/logos/bizlink.png",
    logoAlt: "BizLink logo",
    logoTone: "dark",
    capabilities: ["Workplace Safety Monitoring", "Real-Time Alerts", "Natural-Language Search", "Privacy-by-Design"],
    paragraph:
      "BizLink is a Singapore organisation whose public mark describes its work as serving the disadvantaged and enabling employment. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Training centres, workshops and community sites still rely on staff to notice safety events and later reconstruct what happened. Sensemaker is intended to shorten that loop: plain-language alerts for described risks, and searchable footage when a supervisor needs the relevant moment.",
  },
  {
    slug: "mws",
    name: "Methodist Welfare Services",
    shortName: "MWS",
    sector: "Social and elder care",
    logo: "/logos/mws.png",
    logoAlt: "Methodist Welfare Services logo",
    logoTone: "dark",
    capabilities: ["Care-Setting Monitoring", "Real-Time Alerts", "Privacy-by-Design", "Natural-Language Search"],
    paragraph:
      "Methodist Welfare Services provides social and community care in Singapore, including support for older persons and families. It is publicly listed on kookree.ai among the organisations that trust and use Kookree. Care settings cannot staff every corridor, and they also have a duty to limit unnecessary exposure of residents’ footage. Sensemaker can support fall and safety alerts written in ordinary language, while deployment choices keep sensitive video inside the boundary the organisation sets.",
  },
];

export function getOrganisation(slug: string) {
  return organisations.find((item) => item.slug === slug);
}
