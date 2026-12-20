import Link from "next/link";

export default function NotFound() {
  return (
    <section className="ambient min-h-[70vh] px-6 pb-20 pt-36 text-white">
      <div className="container-site max-w-xl">
        <p className="eyebrow eyebrow-dark">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">This page is not on the timeline.</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">The address may have moved. Return home or book a demo.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
