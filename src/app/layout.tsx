import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/supabase/env";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Kookree Sensemaker | Intelligent Video Understanding",
    template: "%s | Kookree",
  },
  description:
    "Sensemaker is Kookree’s vision-language platform for intelligent video understanding. Search footage in plain language, set real-time alerts, and deploy on existing cameras.",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    apple: "/apple-icon",
  },
  openGraph: {
    title: "Kookree Sensemaker | Intelligent Video Understanding",
    description:
      "Search and understand video with plain language. Built in Singapore for enterprise, government, and defence environments.",
    url: siteUrl(),
    siteName: "Kookree",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kookree Sensemaker | Intelligent Video Understanding",
    description: "Search and understand video with plain language.",
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kookree Pte Ltd",
    url: siteUrl(),
    email: settings.contactEmail,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "01-70, 81 Ayer Rajah Crescent",
      addressLocality: "Singapore",
      postalCode: "139967",
      addressCountry: "SG",
    },
    sameAs: [settings.linkedinUrl],
  };

  return (
    <html lang="en-SG" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jakarta.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-bird focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <SiteChrome
          settings={{
            address: settings.address,
            contactEmail: settings.contactEmail,
            phone: settings.phone,
            phoneHref: settings.phoneHref,
            linkedinUrl: settings.linkedinUrl,
          }}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
