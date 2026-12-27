import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { getMessages } from "@/messages";

export async function generateMetadata() {
  const t = getMessages(await getLocale());
  return { title: t.notFound.title, description: t.notFound.body };
}

export default async function NotFound() {
  const t = getMessages(await getLocale());
  return (
    <section className="ambient min-h-[70vh] px-6 pb-20 pt-36 text-white">
      <div className="container-site max-w-xl">
        <p className="eyebrow eyebrow-dark">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">{t.notFound.title}</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">{t.notFound.body}</p>
        <div className="mt-6 flex gap-3">
          <Link href="/" className="btn btn-primary">
            {t.notFound.home}
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            {t.notFound.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
