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
    capabilities: [],
    paragraph:
      "Lianhe Zaobao reported on 14 November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering.",
  },
  {
    slug: "starhub",
    name: "StarHub",
    shortName: "StarHub",
    sector: "Telecommunications",
    logo: "/logos/starhub.png",
    logoAlt: "StarHub logo",
    logoTone: "dark",
    capabilities: [],
    paragraph:
      "The same Lianhe Zaobao report said Kookree’s video analysis solution had been adopted by StarHub.",
  },
  {
    slug: "changi-airport",
    name: "Changi Airport",
    shortName: "Changi Airport",
    sector: "Aviation",
    logo: "/logos/changi-airport.png",
    logoAlt: "Changi Airport logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "dsta",
    name: "DSTA",
    shortName: "DSTA",
    sector: "Defence technology",
    logo: "/logos/dsta.png",
    logoAlt: "DSTA logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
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
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "a-star",
    name: "A*STAR",
    shortName: "A*STAR",
    sector: "Research",
    logo: "/logos/a-star.png",
    logoAlt: "A*STAR logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "aetos",
    name: "AETOS",
    shortName: "AETOS",
    sector: "Security services",
    logo: "/logos/aetos.png",
    logoAlt: "AETOS logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "nparks",
    name: "National Parks",
    shortName: "NParks",
    sector: "Parks",
    logo: "/logos/nparks.png",
    logoAlt: "National Parks logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "ncss",
    name: "NCSS",
    shortName: "NCSS",
    sector: "Social service",
    logo: "/logos/ncss.png",
    logoAlt: "NCSS logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "scs",
    name: "SCS",
    shortName: "SCS",
    sector: "Organisation",
    logo: "/logos/scs.png",
    logoAlt: "SCS logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "bizlink",
    name: "BizLink",
    shortName: "BizLink",
    sector: "Organisation",
    logo: "/logos/bizlink.png",
    logoAlt: "BizLink logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
  {
    slug: "mws",
    name: "Methodist Welfare Services",
    shortName: "MWS",
    sector: "Social service",
    logo: "/logos/mws.png",
    logoAlt: "Methodist Welfare Services logo",
    logoTone: "dark",
    capabilities: [],
    paragraph: "",
  },
];

export function getOrganisation(slug: string) {
  return organisations.find((item) => item.slug === slug);
}
