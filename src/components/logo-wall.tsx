import { trustedBy } from "@/lib/site";

export function LogoWall() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {trustedBy.map((name) => (
        <div
          key={name}
          className="flex min-h-[84px] items-center justify-center rounded-2xl border border-black/8 bg-white px-4 text-center"
        >
          <span className="font-display text-sm font-semibold tracking-[-0.02em] text-charcoal/80">{name}</span>
        </div>
      ))}
    </div>
  );
}
