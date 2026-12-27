import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter, Noto_Sans_SC, Plus_Jakarta_Sans } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteChrome } from "@/components/site-chrome";
import { getSettingsForLocale } from "@/lib/content";
import { htmlLang, languageAlternates } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { siteUrl } from "@/lib/supabase/env";
import { getMessages } from "@/messages";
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

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getMessages(locale);
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: t.meta.title,
      template: "%s | Kookree",
    },
    description: t.meta.description,
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
      apple: "/apple-icon",
    },
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
      siteName: "Kookree",
      locale: locale === "zh" ? "zh_CN" : "en_SG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const settings = await getSettingsForLocale(locale);
  const path = (await headers()).get("x-kookree-path") || "/";
  const alternates = languageAlternates(path, locale);
  const t = getMessages(locale);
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
      addressLocality: locale === "zh" ? "新加坡" : "Singapore",
      postalCode: "139967",
      addressCountry: "SG",
    },
    sameAs: [settings.linkedinUrl],
  };

  return (
    <html lang={htmlLang(locale)} data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jakarta.variable} ${noto.variable} antialiased`}>
        <link rel="canonical" href={alternates.canonical} />
        <link rel="alternate" hrefLang="en-SG" href={alternates.languages["en-SG"]} />
        <link rel="alternate" hrefLang="zh-Hans" href={alternates.languages["zh-Hans"]} />
        <link rel="alternate" hrefLang="x-default" href={alternates.languages["x-default"]} />
        <meta property="og:url" content={alternates.canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LocaleProvider locale={locale}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-bird focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
          >
            {t.skip}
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
        </LocaleProvider>
      </body>
    </html>
  );
}
