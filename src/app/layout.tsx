import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://kookree.ai"),
  title: {
    default: "Kookree Sensemaker | Intelligent Video Understanding",
    template: "%s | Kookree",
  },
  description:
    "Sensemaker is Kookree’s vision-language platform for intelligent video understanding. Search footage in plain language, set real-time alerts, and deploy on existing cameras.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Kookree Sensemaker | Intelligent Video Understanding",
    description:
      "Search and understand video with plain language. Built in Singapore for enterprise, government, and defence environments.",
    url: "https://kookree.ai",
    siteName: "Kookree",
    locale: "en_SG",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jakarta.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-bird focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
