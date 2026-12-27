export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="ambient relative overflow-hidden pb-16 pt-32 text-white">
      <div className="grid-fade absolute inset-0" />
      <div className="container-site page-hero-copy relative max-w-3xl">
        <p className="eyebrow eyebrow-dark">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{title}</h1>
        <p className="mt-5 text-base leading-7 text-white/70 sm:text-lg">{lede}</p>
      </div>
    </section>
  );
}
