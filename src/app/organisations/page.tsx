import { OrganisationsShowcase } from "@/components/organisations-showcase";
import { PageHero } from "@/components/page-hero";
import { getOrganisations } from "@/lib/content";
import { getLocale } from "@/lib/locale-server";
import { localizedMetadata } from "@/lib/page-meta";
import { getMessages } from "@/messages";

export const revalidate = 60;

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return localizedMetadata("/organisations", t.organisations.metaTitle, t.organisations.metaDescription);
}

export default async function OrganisationsPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const organisations = await getOrganisations(locale);
  return (
    <>
      <PageHero eyebrow={t.organisations.eyebrow} title={t.organisations.title} lede={t.organisations.lede} />
      {organisations.length > 0 ? <OrganisationsShowcase organisations={organisations} /> : null}
    </>
  );
}
