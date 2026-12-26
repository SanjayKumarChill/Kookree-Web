import Link from "next/link";
import { Logo } from "@/components/logo";
import { company, footerNav } from "@/lib/site";

export function SiteFooter({
  settings,
}: {
  settings?: {
    address: string;
    contactEmail: string;
    phone: string;
    phoneHref: string;
    linkedinUrl: string;
  };
}) {
  const address = settings?.address ?? company.address;
  const email = settings?.contactEmail ?? company.email;
  const phone = settings?.phone ?? company.phone;
  const phoneHref = settings?.phoneHref ?? company.phoneHref;
  const linkedin = settings?.linkedinUrl ?? company.linkedin;

  return (
    <footer className="bg-ink text-white">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo tone="dark" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
            Kookree builds Sensemaker, a vision-language platform for intelligent video understanding.
            Search, alert, and review footage in plain language.
          </p>
          <p className="mt-5 text-sm leading-6 text-white/70">
            {address}
            <br />
            <a className="inline-flex min-h-11 items-center hover:text-white" href={`mailto:${email}`}>
              {email}
            </a>
            <br />
            <a className="inline-flex min-h-11 items-center hover:text-white" href={phoneHref}>
              {phone}
            </a>
          </p>
        </div>
        {Object.entries(footerNav).map(([heading, links]) => (
          <div key={heading}>
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">{heading}</h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-white/65 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2022–2026 {company.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">
              Terms & Conditions
            </Link>
            <a href={linkedin} className="inline-flex min-h-11 items-center hover:text-white" rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
