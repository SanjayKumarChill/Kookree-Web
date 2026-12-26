import type { Metadata } from "next";
import { OrganisationsShowcase } from "@/components/organisations-showcase";
import { PageHero } from "@/components/page-hero";
import { getOrganisations } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Organisations We Work With",
  description:
    "Organisations publicly listed on kookree.ai as trusting and using Kookree, with the video-intelligence context relevant to each sector.",
  alternates: { canonical: "/organisations" },
};

export default async function OrganisationsPage() {
  const organisations = await getOrganisations();
  return (
    <>
      <PageHero
        eyebrow="Organisations"
        title="The organisations publicly listed with Kookree."
        lede="Each chapter uses the organisation’s real logo and stays within public facts: Lianhe Zaobao’s report of ST Engineering and StarHub adoption, and the trusted-and-used listing on kookree.ai for the rest."
      />
      <OrganisationsShowcase organisations={organisations} />
    </>
  );
}
