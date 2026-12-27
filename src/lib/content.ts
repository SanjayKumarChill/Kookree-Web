import { articles } from "@/lib/articles";
import { pickText, type Locale } from "@/lib/locale";
import { organisations as fallbackOrganisations, type Organisation } from "@/lib/organisations";
import { htmlFromSections } from "@/lib/sanitize";
import { company, metrics as fallbackMetrics, team as fallbackTeam } from "@/lib/site";
import { getPublicSupabase } from "@/lib/supabase/public";
import { caseStudyZh, jobZh, metricsZh, organisationZh, postZh, teamZh } from "@/lib/zh-content";
import { formatMessage, getMessages } from "@/messages";

export type SiteSettings = {
  contactEmail: string;
  phone: string;
  phoneHref: string;
  address: string;
  linkedinUrl: string;
  bookingUrl: string;
  notifyEmail: string;
  metrics: { value: string; label: string; note: string }[];
  addressZh: string;
  metricsZh: { value: string; label: string; note: string }[];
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
  titleZh: string;
  dekZh: string;
  bodyHtmlZh: string;
  categoryZh: string;
  seoTitleZh: string;
  seoDescriptionZh: string;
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
  titleZh: string;
  summaryZh: string;
  bodyHtmlZh: string;
  organisationZh: string;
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
  titleZh: string;
  departmentZh: string;
  locationZh: string;
  employmentTypeZh: string;
  descriptionHtmlZh: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  sortOrder: number;
  roleZh: string;
  bioZh: string;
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
  addressZh: "01-70, 81 Ayer Rajah Crescent, 新加坡 139967",
  metricsZh: metricsZh.map((metric) => ({ ...metric })),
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
    ...zhStory("imda-open-innovation-platform"),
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
    ...zhStory("aircraft-engine-inspection"),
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
    ...zhStory("sensecare-msf"),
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
    ...zhStory("enterprise-adoption"),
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
    ...zhStory("maritime-defence-dialogue"),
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
    ...zhStory("operational-pilots"),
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
    ...zhJob("applied-ai-computer-vision"),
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
    ...zhJob("platform-integration-engineering"),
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
    ...zhJob("enterprise-public-sector-engagement"),
  },
];

function zhStory(slug: string) {
  const zh = caseStudyZh[slug];
  return {
    titleZh: zh?.title ?? "",
    summaryZh: zh?.summary ?? "",
    bodyHtmlZh: zh?.bodyHtml ?? "",
    organisationZh: zh?.organisation ?? "",
  };
}

function zhJob(slug: string) {
  const zh = jobZh[slug];
  return {
    titleZh: zh?.title ?? "",
    departmentZh: zh?.department ?? "",
    locationZh: zh?.location ?? "",
    employmentTypeZh: zh?.employmentType ?? "",
    descriptionHtmlZh: zh?.descriptionHtml ?? "",
  };
}

function phoneHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : company.phoneHref;
}

function readMinutes(html: string) {
  const text = html.replace(/<[^>]+>/g, " ");
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = text.replace(/[\u4e00-\u9fff]/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 350 + words / 180));
}

function storedMinutes(label: string) {
  const match = label.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function formatReadTime(html: string, locale: Locale, stored = "") {
  const minutes = storedMinutes(stored) || readMinutes(html);
  return formatMessage(getMessages(locale).blog.readTime, { minutes });
}

function formatPublicDate(value: string, locale: Locale) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function localizeOrganisation(org: Organisation, locale: Locale, extras?: {
  nameZh?: string | null;
  shortNameZh?: string | null;
  sectorZh?: string | null;
  paragraphZh?: string | null;
  capabilitiesZh?: string[] | null;
}): Organisation {
  if (locale !== "zh") return org;
  const builtin = organisationZh[org.slug];
  const name = pickText(locale, org.name, extras?.nameZh || builtin?.name);
  return {
    ...org,
    name,
    shortName: pickText(locale, org.shortName, extras?.shortNameZh || builtin?.shortName),
    sector: pickText(locale, org.sector, extras?.sectorZh || builtin?.sector),
    paragraph: pickText(locale, org.paragraph, extras?.paragraphZh || builtin?.paragraph),
    capabilities: extras?.capabilitiesZh?.length ? extras.capabilitiesZh : builtin?.capabilities?.length ? builtin.capabilities : org.capabilities,
    logoAlt: `${name} 标识`,
    crestAlt: org.crest ? `${name} 徽章` : undefined,
  };
}

export function fallbackPosts(): BlogPost[] {
  return articles.map((article) => {
    const zh = postZh[article.slug];
    return {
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
      readTime: article.readTime || formatReadTime(htmlFromSections(article.body), "en"),
      titleZh: zh?.title ?? "",
      dekZh: zh?.dek ?? "",
      bodyHtmlZh: zh?.bodyHtml ?? "",
      categoryZh: zh?.category ?? "",
      seoTitleZh: zh?.seoTitle ?? "",
      seoDescriptionZh: zh?.seoDescription ?? "",
    };
  });
}

export function fallbackTeamMembers(): TeamMember[] {
  return fallbackTeam.map((person, index) => ({
    id: person.name,
    name: person.name,
    role: person.role,
    bio: person.bio,
    photoUrl: "",
    sortOrder: index + 1,
    roleZh: teamZh[person.name]?.role ?? "",
    bioZh: teamZh[person.name]?.bio ?? "",
  }));
}

function localizePost(post: BlogPost, locale: Locale): BlogPost {
  const body = pickText(locale, post.bodyHtml, post.bodyHtmlZh);
  return {
    ...post,
    title: pickText(locale, post.title, post.titleZh),
    dek: pickText(locale, post.dek, post.dekZh),
    bodyHtml: body,
    category: pickText(locale, post.category, post.categoryZh),
    seoTitle: pickText(locale, post.seoTitle, post.seoTitleZh || post.titleZh),
    seoDescription: pickText(locale, post.seoDescription, post.seoDescriptionZh || post.dekZh),
    publishedAt: formatPublicDate(post.publishedAt, locale),
    readTime: formatReadTime(body, locale, post.readTime),
  };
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
    const metricsZhRows = Array.isArray(data.metrics_zh) && data.metrics_zh.length > 0 ? data.metrics_zh : fallbackSettings.metricsZh;
    return {
      contactEmail: data.contact_email || fallbackSettings.contactEmail,
      phone: data.phone || fallbackSettings.phone,
      phoneHref: phoneHref(data.phone || fallbackSettings.phone),
      address: data.address || fallbackSettings.address,
      linkedinUrl: data.linkedin_url || fallbackSettings.linkedinUrl,
      bookingUrl: data.booking_url || "",
      notifyEmail: data.notify_email || data.contact_email || fallbackSettings.notifyEmail,
      metrics,
      addressZh: data.address_zh || fallbackSettings.addressZh,
      metricsZh: metricsZhRows,
    };
  }, fallbackSettings);
}

export async function getSettingsForLocale(locale?: Locale): Promise<SiteSettings> {
  const resolved = locale ?? "en";
  const settings = await getSettings();
  if (resolved !== "zh") return settings;
  return {
    ...settings,
    address: pickText(resolved, settings.address, settings.addressZh),
    metrics: settings.metricsZh.length ? settings.metricsZh : settings.metrics,
  };
}

export async function getOrganisations(locale?: Locale): Promise<Organisation[]> {
  const resolved = locale ?? "en";
  const supabase = getPublicSupabase();
  if (!supabase) return fallbackOrganisations.map((org) => localizeOrganisation(org, resolved));

  const rows = await safeQuery(async () => {
    const { data, error } = await supabase
      .from("organisations")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return null;
    return data.map((row) =>
      localizeOrganisation(
        {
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
        },
        resolved,
        {
          nameZh: row.name_zh,
          shortNameZh: row.short_name_zh,
          sectorZh: row.sector_zh,
          paragraphZh: row.paragraph_zh,
          capabilitiesZh: Array.isArray(row.capabilities_zh) ? row.capabilities_zh : [],
        },
      ),
    );
  }, null);

  return rows ?? fallbackOrganisations.map((org) => localizeOrganisation(org, resolved));
}

export async function getTeam(locale?: Locale): Promise<TeamMember[]> {
  const resolved = locale ?? "en";
  const supabase = getPublicSupabase();
  const fallback = fallbackTeamMembers();
  const members = !supabase
    ? fallback
    : await safeQuery(async () => {
        const { data, error } = await supabase
          .from("team_members")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true });
        if (error || !data?.length) return fallback;
        return data.map((row) => ({
          id: row.id,
          name: row.name,
          role: row.role,
          bio: row.bio || "",
          photoUrl: row.photo_url || "",
          sortOrder: row.sort_order ?? 0,
          roleZh: row.role_zh || teamZh[row.name]?.role || "",
          bioZh: row.bio_zh || teamZh[row.name]?.bio || "",
        }));
      }, fallback);

  return members.map((person) => ({
    ...person,
    role: pickText(resolved, person.role, person.roleZh),
    bio: pickText(resolved, person.bio, person.bioZh),
  }));
}

export async function getPosts(locale?: Locale): Promise<BlogPost[]> {
  const resolved = locale ?? "en";
  const supabase = getPublicSupabase();
  const posts = !supabase
    ? fallbackPosts()
    : await safeQuery(async () => {
        const { data, error } = await supabase
          .from("posts")
          .select("*")
          .eq("status", "published")
          .order("published_at", { ascending: false });
        if (error || !data?.length) return fallbackPosts();
        return data.map(mapPost);
      }, fallbackPosts());

  return posts.map((post) => localizePost(post, resolved));
}

export async function getPost(slug: string, locale?: Locale): Promise<BlogPost | null> {
  const posts = await getPosts(locale);
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getCaseStudies(locale?: Locale): Promise<CaseStudy[]> {
  const resolved = locale ?? "en";
  const supabase = getPublicSupabase();
  const stories = !supabase
    ? fallbackCaseStudies
    : await safeQuery(async () => {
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
          titleZh: row.title_zh || caseStudyZh[row.slug]?.title || "",
          summaryZh: row.summary_zh || caseStudyZh[row.slug]?.summary || "",
          bodyHtmlZh: row.body_html_zh || caseStudyZh[row.slug]?.bodyHtml || "",
          organisationZh: row.organisation_zh || caseStudyZh[row.slug]?.organisation || "",
        }));
      }, fallbackCaseStudies);

  return stories.map((story) => ({
    ...story,
    title: pickText(resolved, story.title, story.titleZh),
    summary: pickText(resolved, story.summary, story.summaryZh),
    bodyHtml: pickText(resolved, story.bodyHtml, story.bodyHtmlZh),
    organisation: pickText(resolved, story.organisation, story.organisationZh),
  }));
}

export async function getJobs(locale?: Locale): Promise<JobOpening[]> {
  const resolved = locale ?? "en";
  const supabase = getPublicSupabase();
  const jobs = !supabase
    ? fallbackJobs
    : await safeQuery(async () => {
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
          titleZh: row.title_zh || jobZh[row.slug]?.title || "",
          departmentZh: row.department_zh || jobZh[row.slug]?.department || "",
          locationZh: row.location_zh || jobZh[row.slug]?.location || "",
          employmentTypeZh: row.employment_type_zh || jobZh[row.slug]?.employmentType || "",
          descriptionHtmlZh: row.description_html_zh || jobZh[row.slug]?.descriptionHtml || "",
        }));
      }, fallbackJobs);

  return jobs.map((job) => ({
    ...job,
    title: pickText(resolved, job.title, job.titleZh),
    department: pickText(resolved, job.department, job.departmentZh),
    location: pickText(resolved, job.location, job.locationZh),
    employmentType: pickText(resolved, job.employmentType, job.employmentTypeZh),
    descriptionHtml: pickText(resolved, job.descriptionHtml, job.descriptionHtmlZh),
  }));
}

function mapPost(row: Record<string, unknown>): BlogPost {
  const slug = String(row.slug);
  const builtin = postZh[slug];
  const bodyHtml = String(row.body_html ?? "");
  return {
    id: String(row.id),
    slug,
    title: String(row.title),
    dek: String(row.dek ?? ""),
    bodyHtml,
    coverUrl: String(row.cover_url ?? ""),
    category: String(row.category ?? "Insights"),
    author: String(row.author ?? "Kookree"),
    seoTitle: String(row.seo_title || row.title),
    seoDescription: String(row.seo_description || row.dek || ""),
    status: row.status === "draft" ? "draft" : "published",
    publishedAt: row.published_at ? String(row.published_at) : "",
    readTime: "",
    titleZh: String(row.title_zh || builtin?.title || ""),
    dekZh: String(row.dek_zh || builtin?.dek || ""),
    bodyHtmlZh: String(row.body_html_zh || builtin?.bodyHtml || ""),
    categoryZh: String(row.category_zh || builtin?.category || ""),
    seoTitleZh: String(row.seo_title_zh || builtin?.seoTitle || ""),
    seoDescriptionZh: String(row.seo_description_zh || builtin?.seoDescription || ""),
  };
}
