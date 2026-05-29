const items = [
  "1,000s of happy customers",
  "Quality you can trust",
  "Built for all weather",
  "Delivered to your door",
  "Trusted by enthusiasts",
  "Pro-grade formulas",
];

export default function TrustTicker() {
  return (
    <div className="overflow-hidden border-y border-line bg-concrete no-bar">
      <div className="marquee-track marquee-fast py-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <span key={i} className="inline-flex items-center">
            {items.map((t) => (
              <span key={t} className="mx-8 inline-flex items-center gap-3">
                <span className="font-display text-xl text-muted">{t}</span>
                <span className="text-safety">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
