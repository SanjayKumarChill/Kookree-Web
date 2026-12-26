import { writeFileSync } from "node:fs";
import { articles } from "../src/lib/articles.ts";
import { organisations } from "../src/lib/organisations.ts";
import { metrics, team } from "../src/lib/site.ts";

function sql(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function htmlFromSections(sections) {
  return sections
    .map(
      (section) =>
        `<h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}`,
    )
    .join("");
}

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const caseStudies = [
  ["imda-open-innovation-platform", "Four IMDA Open Innovation Platform wins", "Kookree has won the IMDA Open Innovation Platform four times, including public accounts of awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.", "IMDA", 1],
  ["aircraft-engine-inspection", "Aircraft-engine inspection", "The third IMDA PIXEL / OIP win addressed aircraft-engine borescope inspection for aerospace MRO, supporting human-in-the-loop review of defects such as cracks, corrosion, foreign object debris, and thermal damage.", "A*STAR ARTC / SAESL", 2],
  ["sensecare-msf", "SENSECARE for MSF", "Kookree’s fourth IMDA OIP win addressed a child-protection challenge from the Ministry of Social and Family Development. SENSECARE is described as an AI-powered, privacy-preserving early warning and response system.", "Ministry of Social and Family Development", 3],
  ["enterprise-adoption", "Enterprise adoption", "Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub.", "ST Engineering and StarHub", 4],
  ["maritime-defence-dialogue", "Maritime and defence dialogue", "Asian Defence Journal interviewed CEO Kelvin Kok at IMDEX Asia 2025 on privacy, maritime domain awareness, natural-language video search, and edge or on-premise deployment.", "IMDEX Asia", 5],
  ["operational-pilots", "Operational pilots", "Kookree’s public materials describe deployments and trials across security, media, storage, logistics, airport, and defence users.", "Public materials", 6],
];

const jobs = [
  ["applied-ai-computer-vision", "Applied AI and computer vision", "Engineering", "Model, evaluation, and deployment work behind Sensemaker.", 1],
  ["platform-integration-engineering", "Platform and integration engineering", "Engineering", "Camera ingest, on-premise delivery, and operator interfaces for Sensemaker deployments.", 2],
  ["enterprise-public-sector-engagement", "Enterprise and public-sector engagement", "Business", "Scoping pilots with security, government, and industry teams.", 3],
];

const lines = [];
lines.push("-- Seed current Kookree website content. Safe to re-run: existing rows are left in place.");
lines.push("insert into public.site_settings (id, contact_email, phone, address, linkedin_url, booking_url, notify_email, metrics)");
lines.push(`values (1, 'enquiry@kookree.ai', '+65 8833 3210', '01-70, 81 Ayer Rajah Crescent, Singapore 139967', 'https://www.linkedin.com/company/kookree-ai', '', 'enquiry@kookree.ai', ${sql(JSON.stringify(metrics))}::jsonb)`);
lines.push("on conflict (id) do nothing;");
lines.push("");

organisations.forEach((org, index) => {
  lines.push(
    `insert into public.organisations (slug, name, short_name, sector, logo_url, crest_url, logo_tone, paragraph, capabilities, sort_order, published) values (${sql(org.slug)}, ${sql(org.name)}, ${sql(org.shortName)}, ${sql(org.sector)}, ${sql(org.logo)}, ${sql(org.crest ?? "")}, ${sql(org.logoTone)}, ${sql(org.paragraph)}, ARRAY[${org.capabilities.map(sql).join(", ")}]::text[], ${index + 1}, true) on conflict (slug) do nothing;`,
  );
});
lines.push("");

team.forEach((person, index) => {
  lines.push(
    `insert into public.team_members (name, role, bio, sort_order, published) select ${sql(person.name)}, ${sql(person.role)}, ${sql(person.bio)}, ${index + 1}, true where not exists (select 1 from public.team_members where name = ${sql(person.name)});`,
  );
});
lines.push("");

articles.forEach((article) => {
  const body = htmlFromSections(article.body);
  lines.push(
    `insert into public.posts (slug, title, dek, body_html, category, author, seo_title, seo_description, status, published_at) values (${sql(article.slug)}, ${sql(article.title)}, ${sql(article.dek)}, ${sql(body)}, ${sql(article.category)}, 'Kookree', ${sql(article.title)}, ${sql(article.dek)}, 'published', now()) on conflict (slug) do nothing;`,
  );
});
lines.push("");

caseStudies.forEach(([slug, title, summary, organisation, order]) => {
  lines.push(
    `insert into public.case_studies (slug, title, summary, body_html, organisation, status, sort_order) values (${sql(slug)}, ${sql(title)}, ${sql(summary)}, ${sql(`<p>${summary}</p>`)}, ${sql(organisation)}, 'published', ${order}) on conflict (slug) do nothing;`,
  );
});
lines.push("");

jobs.forEach(([slug, title, department, description, order]) => {
  lines.push(
    `insert into public.jobs (slug, title, department, location, employment_type, description_html, status, sort_order) values (${sql(slug)}, ${sql(title)}, ${sql(department)}, 'Singapore', 'Full-time', ${sql(`<p>${description}</p>`)}, 'published', ${order}) on conflict (slug) do nothing;`,
  );
});
lines.push("");

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), `${lines.join("\n")}\n`);
console.log("Wrote supabase/seed.sql");
