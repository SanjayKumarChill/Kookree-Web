"use client";

import { usePathname } from "next/navigation";
import { ConsentBanner } from "@/components/consent-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: {
    address: string;
    contactEmail: string;
    phone: string;
    phoneHref: string;
    linkedinUrl: string;
  };
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter settings={settings} />
      <ConsentBanner />
    </>
  );
}
