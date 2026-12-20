import type { Metadata } from "next";
import { OrganisationsShowcase } from "@/components/organisations-showcase";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Organisations We Work With",
  description:
    "Organisations publicly listed on kookree.ai as trusting and using Kookree, with the video-intelligence context relevant to each sector.",
};

export default function OrganisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Organisations"
        title="The organisations publicly listed with Kookree."
        lede="Each chapter uses the organisation’s real logo and stays within public facts: Lianhe Zaobao’s report of ST Engineering and StarHub adoption, and the trusted-and-used listing on kookree.ai for the rest."
      />
      <OrganisationsShowcase />
    </>
  );
}
