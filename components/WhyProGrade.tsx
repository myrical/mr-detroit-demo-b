import Reveal from "./Reveal";

const specs = [
  {
    n: "01",
    t: "Pro-Grade Formulas",
    d: "The same concentrated soaps, degreasers and dressings the detail shops run — bottled for your driveway.",
  },
  {
    n: "02",
    t: "Built for All Weather",
    d: "Salt, grime, summer bake or winter slush. Engineered to perform from Detroit January to July.",
  },
  {
    n: "03",
    t: "Complete Kits, No Gaps",
    d: "Buckets, mitts, brushes and bottles bundled by job. Everything you need lands in one box.",
  },
  {
    n: "04",
    t: "Satisfaction Guaranteed",
    d: "Fast free shipping, secure checkout and a 14-day return window. Shine or your money back.",
  },
];

export default function WhyProGrade() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal>
        <div className="mb-12 flex items-center gap-4">
          <span className="hazard h-4 w-16 plate" />
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9]">
            Spec <span className="text-safety">Sheet</span>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {specs.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06}>
            <div className="group h-full bg-panel p-7 transition-colors hover:bg-concrete">
              <span className="font-display text-5xl text-line2 transition-colors group-hover:text-safety">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-xl leading-tight">{s.t}</h3>
              <p className="mt-3 text-sm text-muted">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
