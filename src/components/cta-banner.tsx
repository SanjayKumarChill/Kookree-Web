import Link from "next/link";

export function CtaBanner({
  title = "See Sensemaker on your own cameras.",
  body = "Book a working session with Kookree. We will map your camera estate, deployment constraints, and the first questions your operators need to answer.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-paper py-16">
      <div className="container-site overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="eyebrow eyebrow-dark">Next step</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact" className="btn btn-primary">
              Book a Demo
            </Link>
            <Link href="/#demo" className="btn btn-ghost">
              Try Interactive Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
