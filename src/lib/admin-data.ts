"use client";

import {
  fallbackCaseStudies,
  fallbackJobs,
  fallbackPosts,
  fallbackSettings,
  fallbackTeamMembers,
  type BlogPost,
  type CaseStudy,
  type JobOpening,
  type SiteSettings,
  type TeamMember,
} from "@/lib/content";
import { organisations as fallbackOrganisations } from "@/lib/organisations";
import { organisationZh } from "@/lib/zh-content";
import { slugify } from "@/lib/sanitize";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { hasSupabasePublicConfig } from "@/lib/supabase/env";

export type AdminOrganisation = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  sector: string;
  logoUrl: string;
  crestUrl: string;
  logoTone: "dark" | "light";
  paragraph: string;
  websiteUrl: string;
  capabilities: string[];
  sortOrder: number;
  published: boolean;
  nameZh: string;
  shortNameZh: string;
  sectorZh: string;
  paragraphZh: string;
  capabilitiesZh: string[];
};

export type Enquiry = {
  id: string;
  kind: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  payload: Record<string, unknown>;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};

const PREVIEW_KEY = "kookree-admin-preview";

type PreviewState = {
  posts: BlogPost[];
  organisations: AdminOrganisation[];
  stories: CaseStudy[];
  jobs: JobOpening[];
  team: TeamMember[];
  enquiries: Enquiry[];
  settings: SiteSettings;
};

function previewFallback(): PreviewState {
  return {
    posts: fallbackPosts(),
    organisations: fallbackOrganisations.map((org, index) => ({
      id: org.slug,
      slug: org.slug,
      name: org.name,
      shortName: org.shortName,
      sector: org.sector,
      logoUrl: org.logo,
      crestUrl: org.crest ?? "",
      logoTone: org.logoTone,
      paragraph: org.paragraph,
      websiteUrl: org.websiteUrl ?? "",
      capabilities: org.capabilities,
      sortOrder: index + 1,
      published: true,
      nameZh: organisationZh[org.slug]?.name ?? "",
      shortNameZh: organisationZh[org.slug]?.shortName ?? "",
      sectorZh: organisationZh[org.slug]?.sector ?? "",
      paragraphZh: organisationZh[org.slug]?.paragraph ?? "",
      capabilitiesZh: organisationZh[org.slug]?.capabilities ?? [],
    })),
    stories: fallbackCaseStudies,
    jobs: fallbackJobs,
    team: fallbackTeamMembers(),
    enquiries: [
      {
        id: "sample-1",
        kind: "demo",
        name: "Sample enquiry",
        email: "visitor@example.com",
        company: "Example organisation",
        phone: "",
        message: "This sample appears only in preview mode so you can see how the inbox looks.",
        payload: { industry: "Security and surveillance" },
        status: "new",
        createdAt: new Date().toISOString(),
      },
    ],
    settings: fallbackSettings,
  };
}

function readPreview(): PreviewState {
  if (typeof window === "undefined") return previewFallback();
  const raw = window.localStorage.getItem(PREVIEW_KEY);
  if (!raw) return previewFallback();
  try {
    return { ...previewFallback(), ...JSON.parse(raw) };
  } catch {
    return previewFallback();
  }
}

function writePreview(state: PreviewState) {
  window.localStorage.setItem(PREVIEW_KEY, JSON.stringify(state));
}

export function isPreviewMode() {
  return !hasSupabasePublicConfig();
}

function client() {
  const supabase = createBrowserSupabase();
  if (!supabase) throw new Error("The website database is not connected yet.");
  return supabase;
}

export async function listPosts(): Promise<BlogPost[]> {
  if (isPreviewMode()) return readPreview().posts;
  const { data, error } = await client().from("posts").select("*").order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    dek: row.dek ?? "",
    bodyHtml: row.body_html ?? "",
    coverUrl: row.cover_url ?? "",
    category: row.category ?? "Insights",
    author: row.author ?? "Kookree",
    seoTitle: row.seo_title ?? "",
    seoDescription: row.seo_description ?? "",
    status: row.status === "published" ? "published" : "draft",
    publishedAt: row.published_at ?? "",
    readTime: "",
    titleZh: row.title_zh ?? "",
    dekZh: row.dek_zh ?? "",
    bodyHtmlZh: row.body_html_zh ?? "",
    categoryZh: row.category_zh ?? "",
    seoTitleZh: row.seo_title_zh ?? "",
    seoDescriptionZh: row.seo_description_zh ?? "",
  }));
}

export async function savePost(post: BlogPost) {
  const slug = post.slug || slugify(post.title) || `post-${Date.now()}`;
  const next = { ...post, slug };
  if (isPreviewMode()) {
    const state = readPreview();
    const exists = state.posts.some((item) => item.id === next.id);
    state.posts = exists ? state.posts.map((item) => (item.id === next.id ? next : item)) : [next, ...state.posts];
    writePreview(state);
    return next;
  }
  const payload = {
    slug,
    title: next.title,
    dek: next.dek,
    body_html: next.bodyHtml,
    cover_url: next.coverUrl,
    category: next.category,
    author: next.author,
    seo_title: next.seoTitle || next.title,
    seo_description: next.seoDescription || next.dek,
    title_zh: next.titleZh,
    dek_zh: next.dekZh,
    body_html_zh: next.bodyHtmlZh,
    category_zh: next.categoryZh,
    seo_title_zh: next.seoTitleZh,
    seo_description_zh: next.seoDescriptionZh,
    status: next.status,
    published_at: next.status === "published" ? next.publishedAt || new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };
  if (next.id.startsWith("new-")) {
    const { data, error } = await client().from("posts").insert(payload).select("*").single();
    if (error) throw error;
    return { ...next, id: data.id, slug: data.slug };
  }
  const { error } = await client().from("posts").update(payload).eq("id", next.id);
  if (error) throw error;
  return next;
}

export async function deletePost(id: string) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.posts = state.posts.filter((item) => item.id !== id);
    writePreview(state);
    return;
  }
  const { error } = await client().from("posts").delete().eq("id", id);
  if (error) throw error;
}

export async function listOrganisations(): Promise<AdminOrganisation[]> {
  if (isPreviewMode()) return readPreview().organisations.sort((a, b) => a.sortOrder - b.sortOrder);
  const { data, error } = await client().from("organisations").select("*").order("sort_order");
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortName: row.short_name,
    sector: row.sector ?? "",
    logoUrl: row.logo_url ?? "",
    crestUrl: row.crest_url ?? "",
    logoTone: row.logo_tone === "light" ? "light" : "dark",
    paragraph: row.paragraph ?? "",
    websiteUrl: row.website_url ?? "",
    capabilities: row.capabilities ?? [],
    sortOrder: row.sort_order ?? 0,
    published: Boolean(row.published),
    nameZh: row.name_zh ?? "",
    shortNameZh: row.short_name_zh ?? "",
    sectorZh: row.sector_zh ?? "",
    paragraphZh: row.paragraph_zh ?? "",
    capabilitiesZh: row.capabilities_zh ?? [],
  }));
}

export async function saveOrganisation(item: AdminOrganisation) {
  const slug = item.slug || slugify(item.name) || `customer-${Date.now()}`;
  const next = { ...item, slug, shortName: item.shortName || item.name };
  if (isPreviewMode()) {
    const state = readPreview();
    const exists = state.organisations.some((row) => row.id === next.id);
    state.organisations = exists
      ? state.organisations.map((row) => (row.id === next.id ? next : row))
      : [...state.organisations, next];
    writePreview(state);
    return next;
  }
  const payload = {
    slug,
    name: next.name,
    short_name: next.shortName,
    sector: next.sector,
    logo_url: next.logoUrl,
    crest_url: next.crestUrl,
    logo_tone: next.logoTone,
    paragraph: next.paragraph,
    website_url: next.websiteUrl,
    capabilities: next.capabilities,
    name_zh: next.nameZh,
    short_name_zh: next.shortNameZh,
    sector_zh: next.sectorZh,
    paragraph_zh: next.paragraphZh,
    capabilities_zh: next.capabilitiesZh,
    sort_order: next.sortOrder,
    published: next.published,
    updated_at: new Date().toISOString(),
  };
  if (next.id.startsWith("new-")) {
    const { data, error } = await client().from("organisations").insert(payload).select("*").single();
    if (error) throw error;
    return { ...next, id: data.id };
  }
  const { error } = await client().from("organisations").update(payload).eq("id", next.id);
  if (error) throw error;
  return next;
}

export async function reorderOrganisations(items: AdminOrganisation[]) {
  const next = items.map((item, index) => ({ ...item, sortOrder: index + 1 }));
  if (isPreviewMode()) {
    const state = readPreview();
    state.organisations = next;
    writePreview(state);
    return next;
  }
  await Promise.all(next.map((item) => client().from("organisations").update({ sort_order: item.sortOrder }).eq("id", item.id)));
  return next;
}

export async function deleteOrganisation(id: string) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.organisations = state.organisations.filter((item) => item.id !== id);
    writePreview(state);
    return;
  }
  const { error } = await client().from("organisations").delete().eq("id", id);
  if (error) throw error;
}

export async function listStories(): Promise<CaseStudy[]> {
  if (isPreviewMode()) return readPreview().stories.sort((a, b) => a.sortOrder - b.sortOrder);
  const { data, error } = await client().from("case_studies").select("*").order("sort_order");
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary ?? "",
    bodyHtml: row.body_html ?? "",
    coverUrl: row.cover_url ?? "",
    organisation: row.organisation ?? "",
    status: row.status === "published" ? "published" : "draft",
    sortOrder: row.sort_order ?? 0,
    titleZh: row.title_zh ?? "",
    summaryZh: row.summary_zh ?? "",
    bodyHtmlZh: row.body_html_zh ?? "",
    organisationZh: row.organisation_zh ?? "",
  }));
}

export async function saveStory(item: CaseStudy) {
  const slug = item.slug || slugify(item.title) || `story-${Date.now()}`;
  const next = { ...item, slug };
  if (isPreviewMode()) {
    const state = readPreview();
    const exists = state.stories.some((row) => row.id === next.id);
    state.stories = exists ? state.stories.map((row) => (row.id === next.id ? next : row)) : [...state.stories, next];
    writePreview(state);
    return next;
  }
  const payload = {
    slug,
    title: next.title,
    summary: next.summary,
    body_html: next.bodyHtml,
    cover_url: next.coverUrl,
    organisation: next.organisation,
    title_zh: next.titleZh,
    summary_zh: next.summaryZh,
    body_html_zh: next.bodyHtmlZh,
    organisation_zh: next.organisationZh,
    status: next.status,
    sort_order: next.sortOrder,
    updated_at: new Date().toISOString(),
  };
  if (next.id.startsWith("new-")) {
    const { data, error } = await client().from("case_studies").insert(payload).select("*").single();
    if (error) throw error;
    return { ...next, id: data.id };
  }
  const { error } = await client().from("case_studies").update(payload).eq("id", next.id);
  if (error) throw error;
  return next;
}

export async function deleteStory(id: string) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.stories = state.stories.filter((item) => item.id !== id);
    writePreview(state);
    return;
  }
  const { error } = await client().from("case_studies").delete().eq("id", id);
  if (error) throw error;
}

export async function listJobs(): Promise<JobOpening[]> {
  if (isPreviewMode()) return readPreview().jobs.sort((a, b) => a.sortOrder - b.sortOrder);
  const { data, error } = await client().from("jobs").select("*").order("sort_order");
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    department: row.department ?? "",
    location: row.location ?? "Singapore",
    employmentType: row.employment_type ?? "Full-time",
    descriptionHtml: row.description_html ?? "",
    status: row.status === "published" ? "published" : "draft",
    sortOrder: row.sort_order ?? 0,
    titleZh: row.title_zh ?? "",
    departmentZh: row.department_zh ?? "",
    locationZh: row.location_zh ?? "",
    employmentTypeZh: row.employment_type_zh ?? "",
    descriptionHtmlZh: row.description_html_zh ?? "",
  }));
}

export async function saveJob(item: JobOpening) {
  const slug = item.slug || slugify(item.title) || `job-${Date.now()}`;
  const next = { ...item, slug };
  if (isPreviewMode()) {
    const state = readPreview();
    const exists = state.jobs.some((row) => row.id === next.id);
    state.jobs = exists ? state.jobs.map((row) => (row.id === next.id ? next : row)) : [...state.jobs, next];
    writePreview(state);
    return next;
  }
  const payload = {
    slug,
    title: next.title,
    department: next.department,
    location: next.location,
    employment_type: next.employmentType,
    description_html: next.descriptionHtml,
    title_zh: next.titleZh,
    department_zh: next.departmentZh,
    location_zh: next.locationZh,
    employment_type_zh: next.employmentTypeZh,
    description_html_zh: next.descriptionHtmlZh,
    status: next.status,
    sort_order: next.sortOrder,
    updated_at: new Date().toISOString(),
  };
  if (next.id.startsWith("new-")) {
    const { data, error } = await client().from("jobs").insert(payload).select("*").single();
    if (error) throw error;
    return { ...next, id: data.id };
  }
  const { error } = await client().from("jobs").update(payload).eq("id", next.id);
  if (error) throw error;
  return next;
}

export async function deleteJob(id: string) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.jobs = state.jobs.filter((item) => item.id !== id);
    writePreview(state);
    return;
  }
  const { error } = await client().from("jobs").delete().eq("id", id);
  if (error) throw error;
}

export async function listTeam(): Promise<TeamMember[]> {
  if (isPreviewMode()) return readPreview().team.sort((a, b) => a.sortOrder - b.sortOrder);
  const { data, error } = await client().from("team_members").select("*").order("sort_order");
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    role: row.role,
    bio: row.bio ?? "",
    photoUrl: row.photo_url ?? "",
    sortOrder: row.sort_order ?? 0,
    roleZh: row.role_zh ?? "",
    bioZh: row.bio_zh ?? "",
  }));
}

export async function saveTeamMember(item: TeamMember) {
  if (isPreviewMode()) {
    const state = readPreview();
    const exists = state.team.some((row) => row.id === item.id);
    state.team = exists ? state.team.map((row) => (row.id === item.id ? item : row)) : [...state.team, item];
    writePreview(state);
    return item;
  }
  const payload = {
    name: item.name,
    role: item.role,
    bio: item.bio,
    role_zh: item.roleZh,
    bio_zh: item.bioZh,
    photo_url: item.photoUrl,
    sort_order: item.sortOrder,
    published: true,
    updated_at: new Date().toISOString(),
  };
  if (item.id.startsWith("new-")) {
    const { data, error } = await client().from("team_members").insert(payload).select("*").single();
    if (error) throw error;
    return { ...item, id: data.id };
  }
  const { error } = await client().from("team_members").update(payload).eq("id", item.id);
  if (error) throw error;
  return item;
}

export async function reorderTeam(items: TeamMember[]) {
  const next = items.map((item, index) => ({ ...item, sortOrder: index + 1 }));
  if (isPreviewMode()) {
    const state = readPreview();
    state.team = next;
    writePreview(state);
    return next;
  }
  await Promise.all(next.map((item) => client().from("team_members").update({ sort_order: item.sortOrder }).eq("id", item.id)));
  return next;
}

export async function deleteTeamMember(id: string) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.team = state.team.filter((item) => item.id !== id);
    writePreview(state);
    return;
  }
  const { error } = await client().from("team_members").delete().eq("id", id);
  if (error) throw error;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  if (isPreviewMode()) return readPreview().enquiries;
  const { data, error } = await client().from("enquiries").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    kind: row.kind,
    name: row.name,
    email: row.email,
    company: row.company ?? "",
    phone: row.phone ?? "",
    message: row.message ?? "",
    payload: row.payload ?? {},
    status: row.status,
    createdAt: row.created_at,
  }));
}

export async function updateEnquiryStatus(id: string, status: Enquiry["status"]) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.enquiries = state.enquiries.map((item) => (item.id === id ? { ...item, status } : item));
    writePreview(state);
    return;
  }
  const { error } = await client().from("enquiries").update({ status }).eq("id", id);
  if (error) throw error;
}

export async function loadSettings(): Promise<SiteSettings> {
  if (isPreviewMode()) return readPreview().settings;
  const { data, error } = await client().from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw error;
  if (!data) return fallbackSettings;
  return {
    contactEmail: data.contact_email,
    phone: data.phone,
    phoneHref: fallbackSettings.phoneHref,
    address: data.address,
    linkedinUrl: data.linkedin_url,
    bookingUrl: data.booking_url ?? "",
    notifyEmail: data.notify_email,
    metrics: Array.isArray(data.metrics) ? data.metrics : fallbackSettings.metrics,
    addressZh: data.address_zh ?? "",
    metricsZh: Array.isArray(data.metrics_zh) ? data.metrics_zh : fallbackSettings.metricsZh,
  };
}

export async function saveSettings(settings: SiteSettings) {
  if (isPreviewMode()) {
    const state = readPreview();
    state.settings = settings;
    writePreview(state);
    return settings;
  }
  const { error } = await client()
    .from("site_settings")
    .upsert({
      id: 1,
      contact_email: settings.contactEmail,
      phone: settings.phone,
      address: settings.address,
      linkedin_url: settings.linkedinUrl,
      booking_url: settings.bookingUrl,
      notify_email: settings.notifyEmail,
      metrics: settings.metrics,
      address_zh: settings.addressZh,
      metrics_zh: settings.metricsZh,
      updated_at: new Date().toISOString(),
    });
  if (error) throw error;
  return settings;
}

export function blankPost(): BlogPost {
  return {
    id: `new-${Date.now()}`,
    slug: "",
    title: "",
    dek: "",
    bodyHtml: "<p></p>",
    coverUrl: "",
    category: "Insights",
    author: "Kookree",
    seoTitle: "",
    seoDescription: "",
    status: "draft",
    publishedAt: "",
    readTime: "",
    titleZh: "",
    dekZh: "",
    bodyHtmlZh: "",
    categoryZh: "",
    seoTitleZh: "",
    seoDescriptionZh: "",
  };
}
