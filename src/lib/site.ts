export const company = {
  name: "Kookree Pte Ltd",
  shortName: "Kookree",
  product: "Sensemaker",
  domain: "kookree.ai",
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
  { href: "/customers", label: "Customers" },
  { href: "/blog", label: "News" },
  { href: "/company", label: "Company" },
] as const;

export const footerNav = {
  Platform: [
    { href: "/platform", label: "Sensemaker overview" },
    { href: "/platform#search", label: "Natural-language search" },
    { href: "/platform#alerts", label: "Plain-language alerts" },
    { href: "/platform#summaries", label: "Summarisation" },
    { href: "/platform#monitoring", label: "Monitoring" },
    { href: "/platform#deploy", label: "Deployment" },
  ],
  Company: [
    { href: "/company", label: "About Kookree" },
    { href: "/company#team", label: "Team" },
    { href: "/careers", label: "Careers" },
    { href: "/customers", label: "Customers" },
    { href: "/blog", label: "News" },
    { href: "/contact", label: "Contact" },
  ],
  Trust: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms & conditions" },
  ],
};

export const team = [
  { name: "Kelvin Kok", role: "Co-founder", bio: "" },
  { name: "Burhan Ul Tayyab", role: "Co-founder", bio: "" },
  { name: "Nicholas Chua", role: "Co-founder", bio: "" },
  { name: "Edward Goh", role: "Business Development", bio: "" },
] as const;

export const metrics = [
  {
    value: "10×",
    label: "Faster incident detection",
    note: "Pinpoints events within seconds, even in complex environments like warehouses, terminals, or public spaces.",
  },
  {
    value: "90%",
    label: "Operational automation",
    note: "Reduction in manual monitoring through intelligent alerting and autonomous event tagging across video streams.",
  },
  {
    value: "−95%",
    label: "Manual review time",
    note: "Finds specific moments in vast footage libraries. Type what you are looking for in plain language.",
  },
] as const;
