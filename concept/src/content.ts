export const contact = {
  email: "enquiry@kookree.ai",
  phone: "+65 8833 3210",
  phoneHref: "tel:+6588333210",
  address: "01-70, 81 Ayer Rajah Crescent, Singapore 139967",
  linkedin: "https://www.linkedin.com/company/kookree-ai",
  contactUrl: "https://kookree.vercel.app/contact",
};

export const logos = [
  { src: "./logos/st-engineering.png", alt: "ST Engineering logo", tone: "dark" },
  { src: "./logos/starhub.png", alt: "StarHub logo", tone: "light" },
  { src: "./logos/changi-airport.png", alt: "Changi Airport logo", tone: "light" },
  { src: "./logos/dsta.png", alt: "DSTA logo", tone: "light" },
  { src: "./logos/rsn.png", alt: "Republic of Singapore Navy logo", tone: "light" },
  { src: "./logos/a-star.png", alt: "A*STAR logo", tone: "light" },
  { src: "./logos/aetos.png", alt: "AETOS logo", tone: "light" },
  { src: "./logos/nparks.png", alt: "National Parks logo", tone: "light" },
  { src: "./logos/ncss.png", alt: "NCSS logo", tone: "light" },
  { src: "./logos/scs.png", alt: "SCS logo", tone: "light" },
  { src: "./logos/bizlink.png", alt: "BizLink logo", tone: "light" },
  { src: "./logos/mws.png", alt: "Methodist Welfare Services logo", tone: "light" },
] as const;

export const figures = [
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

export const chapters = [
  {
    id: "wide",
    from: 0,
    to: 0.14,
    kicker: "Sensemaker",
    title: "Search and analyse video with just your words.",
    line: "No presets. No limits.",
  },
  {
    id: "into",
    from: 0.14,
    to: 0.28,
    kicker: "Existing systems",
    title: "Fly into one camera.",
    line: "Sensemaker integrates with existing systems.",
  },
  {
    id: "feed",
    from: 0.28,
    to: 0.42,
    kicker: "The feed",
    title: "A plain camera view.",
    line: "Simulated illustration, not a live camera.",
  },
  {
    id: "see",
    from: 0.42,
    to: 0.56,
    kicker: "What the illustration shows",
    title: "The view peels open.",
    line: "Boxes and labels are drawn for this concept. They are not a live result.",
  },
  {
    id: "query",
    from: 0.56,
    to: 0.72,
    kicker: "Plain language",
    title: "Man with backpack.",
    line: "The matching camera is isolated from the wall of feeds.",
  },
  {
    id: "alert",
    from: 0.72,
    to: 0.88,
    kicker: "Alerts",
    title: "Set real-time alerts in plain language.",
    line: "Email, messaging apps, push notifications, and more.",
  },
  {
    id: "close",
    from: 0.88,
    to: 1.01,
    kicker: "Kookree",
    title: "Organisations shown with Kookree.",
    line: "Contact the team.",
  },
] as const;

export function chapterAt(progress: number) {
  return chapters.find((chapter) => progress >= chapter.from && progress < chapter.to) ?? chapters[chapters.length - 1];
}
