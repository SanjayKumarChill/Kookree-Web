import { articles } from "@/lib/articles";
import { organisations as fallbackOrganisations, type Organisation } from "@/lib/organisations";
import { htmlFromSections } from "@/lib/sanitize";
import { company, metrics as fallbackMetrics, team as fallbackTeam } from "@/lib/site";
import { getPublicSupabase } from "@/lib/supabase/public";

export type SiteSettings = {
  contactEmail: string;
  phone: string;
  phoneHref: string;
  address: string;
  linkedinUrl: string;
  bookingUrl: string;
  notifyEmail: string;
  metrics: { value: string; label: string; note: string }[];
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  dek: string;
  bodyHtml: string;
  coverUrl: string;
  category: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  status: "draft" | "published";
  publishedAt: string;
  readTime: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  bodyHtml: string;
  coverUrl: string;
  organisation: string;
  status: "draft" | "published";
  sortOrder: number;
};

export type JobOpening = {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  descriptionHtml: string;
  status: "draft" | "published";
  sortOrder: number;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  sortOrder: number;
};

export const fallbackSettings: SiteSettings = {
  contactEmail: company.email,
  phone: company.phone,
  phoneHref: company.phoneHref,
  address: company.address,
  linkedinUrl: company.linkedin,
  bookingUrl: "",
  notifyEmail: company.email,
  metrics: fallbackMetrics.map((metric) => ({ ...metric })),
};

export const fallbackCaseStudies: CaseStudy[] = [
  {
    id: "oip",
    slug: "imda-open-innovation-platform",
    title: "Four IMDA Open Innovation Platform wins",
    summary:
      "Kookree has won the IMDA Open Innovation Platform four times, including public accounts of awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.",
    bodyHtml:
      "<p>Kookree has won the IMDA Open Innovation Platform four times. Public accounts include awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.</p>",
    coverUrl: "",
    organisation: "IMDA",
    status: "published",
    sortOrder: 1,
  },
  {
    id: "engine",
    slug: "aircraft-engine-inspection",
    title: "Aircraft-engine inspection",
    summary:
      "The third IMDA PIXEL / OIP win addressed aircraft-engine borescope inspection for aerospace MRO, supporting human-in-the-loop review of defects such as cracks, corrosion, foreign object debris, and thermal damage.",
    bodyHtml:
      "<p>The third IMDA PIXEL / OIP win addressed aircraft-engine borescope inspection for aerospace MRO. The work supports human-in-the-loop review of defects such as cracks, corrosion, foreign object debris, and thermal damage. A*STAR ARTC published Kookree as the winner of the related 2024 startup challenge problem statement for SAESL.</p>",
    coverUrl: "",
    organisation: "A*STAR ARTC / SAESL",
    status: "published",
    sortOrder: 2,
  },
  {
    id: "sensecare",
    slug: "sensecare-msf",
    title: "SENSECARE for MSF",
    summary:
      "Kookree’s fourth IMDA OIP win addressed a child-protection challenge from the Ministry of Social and Family Development. SENSECARE is described as an AI-powered, privacy-preserving early warning and response system.",
    bodyHtml:
      "<p>Kookree’s fourth IMDA OIP win addressed a child-protection challenge from the Ministry of Social and Family Development. SENSECARE is described as an AI-powered, privacy-preserving early warning and response system designed to identify potential safeguarding concerns without relying on conventional video surveillance.</p>",
    coverUrl: "",
    organisation: "Ministry of Social and Family Development",
    status: "published",
    sortOrder: 3,
  },
  {
    id: "enterprise",
    slug: "enterprise-adoption",
    title: "Enterprise adoption",
    summary:
      "Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub.",
    bodyHtml:
      "<p>Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub. NTU’s 2024 Innovation Port note recorded proof-of-concept trials with an airport and users in the defence sector.</p>",
    coverUrl: "",
    organisation: "ST Engineering and StarHub",
    status: "published",
    sortOrder: 4,
  },
  {
    id: "maritime",
    slug: "maritime-defence-dialogue",
    title: "Maritime and defence dialogue",
    summary:
      "Asian Defence Journal interviewed CEO Kelvin Kok at IMDEX Asia 2025 on privacy, maritime domain awareness, natural-language video search, and edge or on-premise deployment.",
    bodyHtml:
      "<p>Asian Defence Journal interviewed CEO Kelvin Kok at IMDEX Asia 2025 on privacy, maritime domain awareness, natural-language video search, and edge or on-premise deployment.</p>",
    coverUrl: "",
    organisation: "IMDEX Asia",
    status: "published",
    sortOrder: 5,
  },
  {
    id: "pilots",
    slug: "operational-pilots",
    title: "Operational pilots",
    summary:
      "Kookree’s public materials describe deployments and trials across security, media, storage, logistics, airport, and defence users.",
    bodyHtml:
      "<p>Kookree’s public materials describe deployments and trials across security, media, storage, logistics, airport, and defence users. Detailed customer outcomes beyond these public statements are available under NDA.</p>",
    coverUrl: "",
    organisation: "Public materials",
    status: "published",
    sortOrder: 6,
  },
];

export const fallbackJobs: JobOpening[] = [
  {
    id: "applied-ai",
    slug: "applied-ai-computer-vision",
    title: "Applied AI and computer vision",
    department: "Engineering",
    location: "Singapore",
    employmentType: "Full-time",
    descriptionHtml:
      "<p>Model, evaluation, and deployment work behind Sensemaker. Write to the team with your background if this matches your experience.</p>",
    status: "published",
    sortOrder: 1,
  },
  {
    id: "platform",
    slug: "platform-integration-engineering",
    title: "Platform and integration engineering",
    department: "Engineering",
    location: "Singapore",
    employmentType: "Full-time",
    descriptionHtml:
      "<p>Camera ingest, on-premise delivery, and operator interfaces for Sensemaker deployments.</p>",
    status: "published",
    sortOrder: 2,
  },
  {
    id: "engagement",
    slug: "enterprise-public-sector-engagement",
    title: "Enterprise and public-sector engagement",
    department: "Business",
    location: "Singapore",
    employmentType: "Full-time",
    descriptionHtml:
      "<p>Scoping pilots with security, government, and industry teams.</p>",
    status: "published",
    sortOrder: 3,
  },
];

function phoneHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : company.phoneHref;
}

function readTimeFromHtml(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 180))} min read`;
}

export function fallbackPosts(): BlogPost[] {
  return articles.map((article) => ({
    id: article.slug,
    slug: article.slug,
    title: article.title,
    dek: article.dek,
    bodyHtml: htmlFromSections(article.body),
    coverUrl: "",
    category: article.category,
    author: "Kookree",
    seoTitle: article.title,
    seoDescription: article.dek,
    status: "published" as const,
    publishedAt: article.date,
    readTime: article.readTime || readTimeFromHtml(htmlFromSections(article.body)),
  }));
}

export function fallbackTeamMembers(): TeamMember[] {
  return fallbackTeam.map((person, index) => ({
    id: person.name,
    name: person.name,
    role: person.role,
    bio: person.bio,
    photoUrl: "",
    sortOrder: index + 1,
  }));
}

async function safeQuery<T>(run: () => Promise<T | null | undefined>, fallback: T): Promise<T> {
  try {
    const result = await run();
    return result ?? fallback;
  } catch {
    return fallback;
  }
}

export async function getSettings(): Promise<SiteSettings> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackSettings;

  return safeQuery(async () => {
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error || !data) return fallbackSettings;
    const metrics = Array.isArray(data.metrics) && data.metrics.length > 0 ? data.metrics : fallbackSettings.metrics;
    return {
      contactEmail: data.contact_email || fallbackSettings.contactEmail,
      phone: data.phone || fallbackSettings.phone,
      phoneHref: phoneHref(data.phone || fallbackSettings.phone),
      address: data.address || fallbackSettings.address,
      linkedinUrl: data.linkedin_url || fallbackSettings.linkedinUrl,
      bookingUrl: data.booking_url || "",
      notifyEmail: data.notify_email || data.contact_email || fallbackSettings.notifyEmail,
      metrics,
    };
  }, fallbackSettings);
}

export async function getOrganisations(): Promise<Organisation[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackOrganisations;

  return safeQuery(async () => {
    const { data, error } = await supabase
      .from("organisations")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return fallbackOrganisations;
    return data.map((row) => ({
      slug: row.slug,
      name: row.name,
      shortName: row.short_name || row.name,
      sector: row.sector || "",
      logo: row.logo_url || "/logos/st-engineering.png",
      logoAlt: `${row.name} logo`,
      crest: row.crest_url || undefined,
      crestAlt: row.crest_url ? `${row.name} crest` : undefined,
      logoTone: row.logo_tone === "light" ? "light" : "dark",
      capabilities: Array.isArray(row.capabilities) ? row.capabilities : [],
      paragraph: row.paragraph || "",
      websiteUrl: row.website_url || "",
    }));
  }, fallbackOrganisations);
}

export async function getTeam(): Promise<TeamMember[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackTeamMembers();

  return safeQuery(async () => {
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return fallbackTeamMembers();
    return data.map((row) => ({
      id: row.id,
      name: row.name,
      role: row.role,
      bio: row.bio || "",
      photoUrl: row.photo_url || "",
      sortOrder: row.sort_order ?? 0,
    }));
  }, fallbackTeamMembers());
}

export async function getPosts(): Promise<BlogPost[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackPosts();

  return safeQuery(async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error || !data?.length) return fallbackPosts();
    return data.map(mapPost);
  }, fallbackPosts());
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackCaseStudies;

  return safeQuery(async () => {
    const { data, error } = await supabase
      .from("case_studies")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return fallbackCaseStudies;
    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      summary: row.summary || "",
      bodyHtml: row.body_html || "",
      coverUrl: row.cover_url || "",
      organisation: row.organisation || "",
      status: "published" as const,
      sortOrder: row.sort_order ?? 0,
    }));
  }, fallbackCaseStudies);
}

export async function getJobs(): Promise<JobOpening[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackJobs;

  return safeQuery(async () => {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return fallbackJobs;
    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      department: row.department || "",
      location: row.location || "Singapore",
      employmentType: row.employment_type || "Full-time",
      descriptionHtml: row.description_html || "",
      status: "published" as const,
      sortOrder: row.sort_order ?? 0,
    }));
  }, fallbackJobs);
}

function mapPost(row: Record<string, unknown>): BlogPost {
  const bodyHtml = String(row.body_html ?? "");
  const publishedAt = row.published_at ? new Date(String(row.published_at)).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }) : "";
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    dek: String(row.dek ?? ""),
    bodyHtml,
    coverUrl: String(row.cover_url ?? ""),
    category: String(row.category ?? "Insights"),
    author: String(row.author ?? "Kookree"),
    seoTitle: String(row.seo_title || row.title),
    seoDescription: String(row.seo_description || row.dek || ""),
    status: row.status === "draft" ? "draft" : "published",
    publishedAt,
    readTime: readTimeFromHtml(bodyHtml),
  };
}
