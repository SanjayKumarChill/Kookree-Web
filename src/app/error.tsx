"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="ambient min-h-[70vh] px-6 pb-20 pt-36 text-white">
      <div className="container-site max-w-xl">
        <p className="eyebrow eyebrow-dark">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">This page could not be loaded.</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">Please try again, or return to the homepage.</p>
        <div className="mt-6 flex gap-3">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
