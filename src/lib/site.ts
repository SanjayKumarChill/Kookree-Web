export const company = {
  name: "Kookree Pte Ltd",
  shortName: "Kookree",
  product: "Sensemaker",
  domain: "kookree.ai",
  founded: "2022",
  email: "enquiry@kookree.ai",
  phone: "+65 8833 3210",
  phoneHref: "tel:+6588333210",
  linkedin: "https://www.linkedin.com/company/kookree-ai",
  addressLine: "01-70, 81 Ayer Rajah Crescent",
  cityLine: "Singapore 139967",
  address: "01-70, 81 Ayer Rajah Crescent, Singapore 139967",
};

export const nav = [
  { href: "/platform", label: "Platform" },
  { href: "/solutions", label: "Solutions" },
  { href: "/technology", label: "Technology" },
  { href: "/security", label: "Security" },
  { href: "/customers", label: "Customers" },
  { href: "/organisations", label: "Organisations" },
  { href: "/resources", label: "Resources" },
  { href: "/company", label: "Company" },
] as const;

export const footerNav = {
  Platform: [
    { href: "/platform", label: "Sensemaker overview" },
    { href: "/platform#search", label: "Natural-language search" },
    { href: "/platform#alerts", label: "Plain-language alerts" },
    { href: "/platform#summaries", label: "Summarisation" },
    { href: "/platform#monitoring", label: "Autonomous monitoring" },
    { href: "/platform#deploy", label: "Deployment modes" },
  ],
  Solutions: [
    { href: "/solutions#security", label: "Security & surveillance" },
    { href: "/solutions#government", label: "Government & public safety" },
    { href: "/solutions#defence", label: "Defence & maritime" },
    { href: "/solutions#aviation", label: "Aviation & MRO" },
    { href: "/solutions#healthcare", label: "Healthcare & elder care" },
    { href: "/solutions#retail", label: "F&B and retail" },
    { href: "/solutions#facilities", label: "Smart facilities" },
  ],
  Company: [
    { href: "/company", label: "About Kookree" },
    { href: "/company#team", label: "Leadership" },
    { href: "/company#careers", label: "Careers" },
    { href: "/customers", label: "Case studies" },
    { href: "/organisations", label: "Organisations" },
    { href: "/resources", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ],
  Trust: [
    { href: "/technology", label: "Technology" },
    { href: "/security", label: "Security & trust" },
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms & conditions" },
  ],
};

export const trustedBy = [
  "ST Engineering",
  "StarHub",
  "Changi Airport",
  "DSTA",
  "Republic of Singapore Navy",
  "A*STAR",
  "AETOS",
  "National Parks",
  "NCSS",
  "SCS",
  "BizLink",
  "Methodist Welfare Services",
] as const;

export const awards = [
  { label: "4× IMDA OIP Winner", detail: "Open Innovation Platform" },
  { label: "Google Cloud AI First", detail: "1 of 25 Singapore companies" },
  { label: "Enterprise Singapore", detail: "Startup support" },
  { label: "NTUitive", detail: "NTU innovation backing" },
  { label: "Lianhe Zaobao", detail: "Press feature" },
  { label: "Asian Defence Journal", detail: "IMDEX Asia interview" },
] as const;

export const team = [
  {
    name: "Kelvin Kok",
    role: "CEO",
    bio: "Leads Kookree’s product direction, partnerships, and public-sector engagements across Singapore and the region.",
  },
  {
    name: "Burhan Ul Tayyab",
    role: "Co-Founder",
    bio: "Co-founded Kookree and helps shape the company’s applied AI work in video understanding.",
  },
  {
    name: "Nicholas Chua",
    role: "Co-Founder",
    bio: "Co-founder and Head of Artificial Intelligence, focused on the models behind Sensemaker.",
  },
  {
    name: "Edward Goh",
    role: "Business Development",
    bio: "Works with enterprise and agency teams to scope pilots, integrations, and operational rollout.",
  },
] as const;

export const metrics = [
  {
    value: "10×",
    label: "Faster incident detection",
    note: "Pinpoints events in seconds across complex sites.",
  },
  {
    value: "90%",
    label: "Operational automation",
    note: "Less manual monitoring through alerting and event tagging.",
  },
  {
    value: "−95%",
    label: "Manual review time",
    note: "Find specific moments by typing what you are looking for.",
  },
] as const;
