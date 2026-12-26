import Link from "next/link";

type LogoProps = {
  tone?: "dark" | "light";
  compact?: boolean;
};

export function BirdMark({
  className = "h-9 w-9",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="#0B1220"
        d="M27.5 23.5c1.4-8.2 10.6-13.6 19.8-11.2 2.8.7 3.8 2.6 2.6 4.1-.9 1.1-2.9 1.3-5.2.5-5.4-1.8-10.2.6-11.6 4.8 4.2-2.6 10.4-3.2 15.6-.8"
      />
      <path
        fill="#0B1220"
        d="M22.8 29.2c.6-7.4 8.4-13.2 17.4-12.2 2.6.3 3.8 1.8 2.8 3.2-.8 1.1-2.6 1.4-4.8.8-5.2-1.4-9.8 1.2-11.2 5.4"
      />
      <circle cx="37" cy="45" r="25.5" fill="#0B1220" />
      <circle cx="36.5" cy="46" r="17.6" fill="#F5C518" />
      <path
        fill="#0B1220"
        d="M20.5 49.5c5.2 9.2 15.4 13.6 24.8 10.2 2.6-1 4.8-2.6 6.4-4.6-1.8 5.2-6.2 9.2-11.8 11.2-8.4 3-17.6-.2-22.2-7.4-1.2-1.9-1.8-4-1.8-6.2 1.4-1.2 2.9-2.2 4.6-3.2Z"
      />
      <circle cx="44.8" cy="40.2" r="4.6" fill="#0B1220" />
      <path fill="#0B1220" d="M58.2 39.2 75.5 45.4 58.2 51.6Z" />
      <path fill="#F5C518" d="M61.4 41.8 70.2 45.4 61.4 49Z" />
    </svg>
  );
}

export function Logo({ tone = "dark", compact = false, href = "/" }: LogoProps & { href?: string }) {
  const word = tone === "dark" ? "text-white" : "text-charcoal";
  return (
    <Link href={href} className="inline-flex items-center gap-2.5" aria-label={href === "/admin" ? "Admin home" : "Kookree home"}>
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
          tone === "dark" ? "bg-[#f6f4ef]" : "bg-transparent"
        }`}
      >
        <BirdMark className="h-9 w-9 shrink-0" />
      </span>
      {compact ? null : (
        <span className={`font-display text-[1.15rem] font-bold tracking-[-0.03em] ${word}`}>
          Kookree
        </span>
      )}
    </Link>
  );
}
