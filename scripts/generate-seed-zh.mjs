import { writeFileSync } from "node:fs";
import { organisationZh, caseStudyZh, jobZh, teamZh, postZh, metricsZh } from "../src/lib/zh-content.ts";

function q(value) {
  return `$zh$${value}$zh$`;
}

function arr(values) {
  return `ARRAY[${values.map((value) => q(value)).join(", ")}]::text[]`;
}

const lines = [
  "-- Simplified Chinese seed for existing public CMS content.",
  "-- Run after supabase/migrations/202612270001_zh_fields.sql.",
  "",
  `update public.site_settings set address_zh = ${q("01-70, 81 Ayer Rajah Crescent, 新加坡 139967")}, metrics_zh = ${q(JSON.stringify(metricsZh))}::jsonb, updated_at = now() where id = 1;`,
  "",
];

for (const [slug, item] of Object.entries(organisationZh)) {
  lines.push(
    `update public.organisations set name_zh = ${q(item.name)}, short_name_zh = ${q(item.shortName)}, sector_zh = ${q(item.sector)}, paragraph_zh = ${q(item.paragraph)}, capabilities_zh = ${arr(item.capabilities)}, updated_at = now() where slug = ${q(slug)};`,
  );
}

lines.push("");
for (const [slug, item] of Object.entries(caseStudyZh)) {
  lines.push(
    `update public.case_studies set title_zh = ${q(item.title)}, summary_zh = ${q(item.summary)}, body_html_zh = ${q(item.bodyHtml)}, organisation_zh = ${q(item.organisation)}, updated_at = now() where slug = ${q(slug)};`,
  );
}

lines.push("");
for (const [slug, item] of Object.entries(jobZh)) {
  lines.push(
    `update public.jobs set title_zh = ${q(item.title)}, department_zh = ${q(item.department)}, location_zh = ${q(item.location)}, employment_type_zh = ${q(item.employmentType)}, description_html_zh = ${q(item.descriptionHtml)}, updated_at = now() where slug = ${q(slug)};`,
  );
}

lines.push("");
for (const [name, item] of Object.entries(teamZh)) {
  lines.push(
    `update public.team_members set role_zh = ${q(item.role)}, bio_zh = ${q(item.bio)}, updated_at = now() where name = ${q(name)};`,
  );
}

lines.push("");
for (const [slug, item] of Object.entries(postZh)) {
  lines.push(
    `update public.posts set title_zh = ${q(item.title)}, dek_zh = ${q(item.dek)}, body_html_zh = ${q(item.bodyHtml)}, category_zh = ${q(item.category)}, seo_title_zh = ${q(item.seoTitle)}, seo_description_zh = ${q(item.seoDescription)}, updated_at = now() where slug = ${q(slug)};`,
  );
}

writeFileSync(new URL("../supabase/seed-zh.sql", import.meta.url), `${lines.join("\n")}\n`);
console.log("Wrote supabase/seed-zh.sql");
